#include "controllers/TaskController.hpp"

#include <chrono>
#include <ctime>
#include <filesystem>
#include <fstream>
#include <iomanip>
#include <map>
#include <set>
#include <sstream>

namespace tasknova {

TaskController::TaskController() {
    loadFromDisk();
}

std::string TaskController::currentTimestamp() {
    const auto now = std::chrono::system_clock::now();
    const std::time_t t = std::chrono::system_clock::to_time_t(now);
    std::tm tmBuf{};
#ifdef _WIN32
    localtime_s(&tmBuf, &t);
#else
    localtime_r(&t, &tmBuf);
#endif
    std::ostringstream oss;
    oss << std::put_time(&tmBuf, "%Y-%m-%d %H:%M:%S");
    return oss.str();
}

std::string TaskController::currentDate() {
    const auto now = std::chrono::system_clock::now();
    const std::time_t t = std::chrono::system_clock::to_time_t(now);
    std::tm tmBuf{};
#ifdef _WIN32
    localtime_s(&tmBuf, &t);
#else
    localtime_r(&t, &tmBuf);
#endif
    std::ostringstream oss;
    oss << std::put_time(&tmBuf, "%Y-%m-%d");
    return oss.str();
}

drogon::HttpResponsePtr TaskController::makeErrorResponse(
    drogon::HttpStatusCode code,
    const std::string& message) {
    Json::Value err;
    err["error"] = message;
    auto resp = drogon::HttpResponse::newHttpJsonResponse(err);
    resp->setStatusCode(code);
    return resp;
}

void TaskController::seedDefaultTasks() {
    const std::string now = currentTimestamp();
    const std::vector<Task> initial = {
        {1, "Design System & UI Tokens", "Finalize TaskNova color palette, typography, and Bootstrap 5 layout rules.", "Core Platform", "Salma Adel", "High", "Completed", "2026-12-03", now, now},
        {2, "Implement Doubly Linked List Engine", "Build C++ TaskLinkedList node insertion, deletion, and traversal.", "Backend Engine", "Omar Hassan", "High", "Completed", "2026-12-04", now, now},
        {3, "Integrate Merge Sort & Quick Sort", "Add in-place linked list sorting algorithms for priority and due dates.", "Backend Engine", "Omar Hassan", "High", "In Progress", "2026-12-07", now, now},
        {4, "Build Binary & Linear Search APIs", "Expose fast search endpoints with comparison telemetry in Drogon.", "Backend Engine", "Youssef Nabil", "Medium", "In Progress", "2026-12-08", now, now},
        {5, "Database Persistence Validation", "Verify JSON serialization and recovery across server restarts.", "Core Platform", "Nour Ibrahim", "Medium", "Todo", "2026-12-10", now, now},
        {6, "Dashboard Metrics & Charts", "Connect status and priority charts to live Drogon API statistics.", "Frontend UI", "Salma Adel", "High", "In Progress", "2026-12-09", now, now},
        {7, "Monthly Calendar Grid View", "Render task deadlines across monthly calendar cells with date filtering.", "Frontend UI", "Laila Samir", "Medium", "Todo", "2026-12-12", now, now},
        {8, "Sprint Review Presentation", "Prepare live demonstration of sorting and searching performance.", "Operations", "Karim Tarek", "Low", "Todo", "2026-12-15", now, now},
        {9, "API Load & Latency Benchmark", "Measure Drogon endpoint throughput under concurrent requests.", "QA & Testing", "Youssef Nabil", "Low", "Todo", "2026-12-18", now, now},
        {10, "Security & Input Sanitization", "Validate task payloads and enforce safe status/priority values.", "QA & Testing", "Nour Ibrahim", "High", "Todo", "2026-12-05", now, now}
    };

    tasks_.clear();
    int maxId = 0;
    for (const auto& t : initial) {
        tasks_.append(t);
        if (t.id > maxId) maxId = t.id;
    }
    nextId_ = maxId + 1;
    saveToDisk();
}

void TaskController::loadFromDisk() {
    std::lock_guard<std::mutex> lock(mutex_);
    std::ifstream in(storagePath_);
    if (!in.is_open()) {
        seedDefaultTasks();
        return;
    }

    Json::Value root;
    Json::CharReaderBuilder builder;
    std::string errs;
    if (!Json::parseFromStream(builder, in, &root, &errs) || !root.isObject()) {
        seedDefaultTasks();
        return;
    }

    tasks_.clear();
    int maxId = 0;
    const Json::Value& arr = root["tasks"];
    if (arr.isArray()) {
        for (const auto& item : arr) {
            Task t = Task::fromJson(item);
            if (t.id <= 0) t.id = ++maxId;
            if (t.id > maxId) maxId = t.id;
            tasks_.append(t);
        }
    }
    nextId_ = std::max(root.get("nextId", maxId + 1).asInt(), maxId + 1);

    if (tasks_.empty()) {
        seedDefaultTasks();
    }
}

void TaskController::saveToDisk() const {
    std::filesystem::path p(storagePath_);
    if (p.has_parent_path()) {
        std::error_code ec;
        std::filesystem::create_directories(p.parent_path(), ec);
    }

    Json::Value root;
    root["nextId"] = nextId_;
    root["tasks"] = tasks_.toJsonArray();

    std::ofstream out(storagePath_, std::ios::trunc);
    if (out.is_open()) {
        Json::StreamWriterBuilder writer;
        writer["indentation"] = "  ";
        std::unique_ptr<Json::StreamWriter> sw(writer.newStreamWriter());
        sw->write(root, &out);
    }
}

void TaskController::getTasks(
    const drogon::HttpRequestPtr& req,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback) {
    std::lock_guard<std::mutex> lock(mutex_);

    const std::string query = req->getParameter("q");
    const std::string searchAlgoStr = req->getParameter("searchAlgo");
    const std::string searchFieldStr = req->getParameter("searchField");
    const std::string sortByStr = req->getParameter("sortBy");
    const std::string sortAlgoStr = req->getParameter("sortAlgo");
    const std::string orderStr = req->getParameter("order");
    const std::string statusFilter = req->getParameter("status");
    const std::string priorityFilter = req->getParameter("priority");
    const std::string projectFilter = req->getParameter("project");

    const SortField sortField = TaskLinkedList::parseSortField(sortByStr.empty() ? "dueDate" : sortByStr);
    const SortOrder sortOrder = TaskLinkedList::parseSortOrder(orderStr.empty() ? "asc" : orderStr);
    const SortAlgorithm sortAlgo = TaskLinkedList::parseSortAlgorithm(sortAlgoStr.empty() ? "merge" : sortAlgoStr);
    const SearchAlgorithm searchAlgo = TaskLinkedList::parseSearchAlgorithm(searchAlgoStr.empty() ? "linear" : searchAlgoStr);
    const SortField searchField = TaskLinkedList::parseSortField(searchFieldStr.empty() ? "title" : searchFieldStr);

    // 1. Sort the underlying Doubly Linked List using the chosen algorithm
    AlgorithmMetrics sortMetrics;
    tasks_.sort(sortField, sortOrder, sortAlgo, sortMetrics);

    // 2. Search/filter across the Linked List using Linear or Binary Search
    AlgorithmMetrics searchMetrics;
    std::vector<Task> matched = tasks_.search(
        query,
        searchAlgo,
        searchField,
        statusFilter,
        priorityFilter,
        projectFilter,
        searchMetrics);

    // If Binary Search was used, re-order matched subset to match requested sortBy/order
    if (searchAlgo == SearchAlgorithm::BINARY_SEARCH && !query.empty() && matched.size() > 1) {
        TaskLinkedList temp;
        for (const auto& t : matched) {
            temp.append(t);
        }
        AlgorithmMetrics reorderMetrics;
        temp.mergeSort(sortField, sortOrder, reorderMetrics);
        matched = temp.toVector();
    }

    Json::Value tasksArr(Json::arrayValue);
    for (const auto& t : matched) {
        tasksArr.append(t.toJson());
    }

    // Collect distinct projects for filter dropdowns
    std::set<std::string> projects;
    for (const auto& t : tasks_.toVector()) {
        if (!t.project.empty()) {
            projects.insert(t.project);
        }
    }
    Json::Value projectsArr(Json::arrayValue);
    for (const auto& p : projects) {
        projectsArr.append(p);
    }

    Json::Value meta;
    meta["totalTasks"] = static_cast<Json::UInt64>(tasks_.size());
    meta["filteredTasks"] = static_cast<Json::UInt64>(matched.size());
    meta["dataStructure"] = "Doubly Linked List";
    meta["sortAlgorithm"] = sortMetrics.algorithmName;
    meta["sortComparisons"] = static_cast<Json::UInt64>(sortMetrics.comparisons);
    meta["sortElapsedUs"] = sortMetrics.elapsedUs;
    meta["searchAlgorithm"] = searchMetrics.algorithmName;
    meta["searchComparisons"] = static_cast<Json::UInt64>(searchMetrics.comparisons);
    meta["searchItemsScanned"] = static_cast<Json::UInt64>(searchMetrics.itemsScanned);
    meta["searchElapsedUs"] = searchMetrics.elapsedUs;

    Json::Value respJson;
    respJson["tasks"] = tasksArr;
    respJson["projects"] = projectsArr;
    respJson["meta"] = meta;

    callback(drogon::HttpResponse::newHttpJsonResponse(respJson));
}

void TaskController::getTaskById(
    const drogon::HttpRequestPtr&,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback,
    int id) {
    std::lock_guard<std::mutex> lock(mutex_);
    AlgorithmMetrics metrics;
    auto found = tasks_.binarySearchById(id, metrics);
    if (!found.has_value()) {
        callback(makeErrorResponse(drogon::k404NotFound, "Task not found"));
        return;
    }

    Json::Value respJson;
    respJson["task"] = found->toJson();
    respJson["algorithm"] = metrics.algorithmName;
    respJson["comparisons"] = static_cast<Json::UInt64>(metrics.comparisons);
    callback(drogon::HttpResponse::newHttpJsonResponse(respJson));
}

void TaskController::createTask(
    const drogon::HttpRequestPtr& req,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback) {
    const auto jsonPtr = req->getJsonObject();
    if (!jsonPtr) {
        callback(makeErrorResponse(drogon::k400BadRequest, "Invalid JSON payload"));
        return;
    }

    const Json::Value& body = *jsonPtr;
    const std::string title = body.get("title", "").asString();
    if (title.empty()) {
        callback(makeErrorResponse(drogon::k400BadRequest, "Task title is required"));
        return;
    }

    std::lock_guard<std::mutex> lock(mutex_);
    const std::string now = currentTimestamp();
    Task task = Task::fromJson(body);
    task.id = nextId_++;
    if (task.project.empty()) task.project = "General";
    if (task.assignee.empty()) task.assignee = "Unassigned";
    task.createdAt = now;
    task.updatedAt = now;

    tasks_.append(task);
    saveToDisk();

    Json::Value respJson;
    respJson["task"] = task.toJson();
    respJson["message"] = "Task created and appended to Linked List";
    auto resp = drogon::HttpResponse::newHttpJsonResponse(respJson);
    resp->setStatusCode(drogon::k201Created);
    callback(resp);
}

void TaskController::updateTask(
    const drogon::HttpRequestPtr& req,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback,
    int id) {
    const auto jsonPtr = req->getJsonObject();
    if (!jsonPtr) {
        callback(makeErrorResponse(drogon::k400BadRequest, "Invalid JSON payload"));
        return;
    }

    std::lock_guard<std::mutex> lock(mutex_);
    Task* existing = tasks_.findNodeById(id);
    if (existing == nullptr) {
        callback(makeErrorResponse(drogon::k404NotFound, "Task not found"));
        return;
    }

    const Json::Value& body = *jsonPtr;
    Task updated = *existing;
    if (body.isMember("title")) {
        const std::string t = body["title"].asString();
        if (t.empty()) {
            callback(makeErrorResponse(drogon::k400BadRequest, "Task title cannot be empty"));
            return;
        }
        updated.title = t;
    }
    if (body.isMember("description")) updated.description = body["description"].asString();
    if (body.isMember("project")) updated.project = body["project"].asString();
    if (body.isMember("assignee")) updated.assignee = body["assignee"].asString();
    if (body.isMember("priority")) updated.priority = Task::normalizePriority(body["priority"].asString());
    if (body.isMember("status")) updated.status = Task::normalizeStatus(body["status"].asString());
    if (body.isMember("dueDate")) updated.dueDate = body["dueDate"].asString();
    updated.updatedAt = currentTimestamp();

    tasks_.updateById(id, updated);
    saveToDisk();

    Json::Value respJson;
    respJson["task"] = updated.toJson();
    respJson["message"] = "Task updated";
    callback(drogon::HttpResponse::newHttpJsonResponse(respJson));
}

void TaskController::deleteTask(
    const drogon::HttpRequestPtr&,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback,
    int id) {
    std::lock_guard<std::mutex> lock(mutex_);
    if (!tasks_.removeById(id)) {
        callback(makeErrorResponse(drogon::k404NotFound, "Task not found"));
        return;
    }
    saveToDisk();

    Json::Value respJson;
    respJson["deletedId"] = id;
    respJson["message"] = "Task removed from Linked List";
    callback(drogon::HttpResponse::newHttpJsonResponse(respJson));
}

void TaskController::getDashboardStats(
    const drogon::HttpRequestPtr&,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback) {
    std::lock_guard<std::mutex> lock(mutex_);

    const std::string today = currentDate();
    int total = 0;
    int todoCount = 0;
    int inProgressCount = 0;
    int completedCount = 0;
    int highCount = 0;
    int mediumCount = 0;
    int lowCount = 0;
    int overdueCount = 0;

    struct ProjectAgg {
        int total = 0;
        int completed = 0;
    };
    std::map<std::string, ProjectAgg> projectStats;

    // Sort a view by dueDate ascending using Merge Sort on Linked List for upcoming tasks
    AlgorithmMetrics metrics;
    tasks_.mergeSort(SortField::DUE_DATE, SortOrder::ASC, metrics);

    Json::Value upcomingArr(Json::arrayValue);
    const TaskNode* cur = tasks_.head();
    while (cur != nullptr) {
        const Task& t = cur->data;
        ++total;

        if (t.status == "Todo") ++todoCount;
        else if (t.status == "In Progress") ++inProgressCount;
        else ++completedCount;

        if (t.priority == "High") ++highCount;
        else if (t.priority == "Medium") ++mediumCount;
        else ++lowCount;

        if (!t.dueDate.empty() && t.dueDate < today && t.status != "Completed") {
            ++overdueCount;
        }

        auto& agg = projectStats[t.project.empty() ? "General" : t.project];
        ++agg.total;
        if (t.status == "Completed") ++agg.completed;

        if (t.status != "Completed" && upcomingArr.size() < 6) {
            upcomingArr.append(t.toJson());
        }

        cur = cur->next;
    }

    Json::Value projectsJson(Json::arrayValue);
    for (const auto& [name, agg] : projectStats) {
        Json::Value p;
        p["name"] = name;
        p["total"] = agg.total;
        p["completed"] = agg.completed;
        p["progress"] = agg.total > 0 ? (agg.completed * 100) / agg.total : 0;
        projectsJson.append(p);
    }

    Json::Value statusBreakdown;
    statusBreakdown["todo"] = todoCount;
    statusBreakdown["inProgress"] = inProgressCount;
    statusBreakdown["completed"] = completedCount;

    Json::Value priorityBreakdown;
    priorityBreakdown["high"] = highCount;
    priorityBreakdown["medium"] = mediumCount;
    priorityBreakdown["low"] = lowCount;

    Json::Value respJson;
    respJson["total"] = total;
    respJson["todo"] = todoCount;
    respJson["inProgress"] = inProgressCount;
    respJson["completed"] = completedCount;
    respJson["overdue"] = overdueCount;
    respJson["completionRate"] = total > 0 ? (completedCount * 100) / total : 0;
    respJson["statusBreakdown"] = statusBreakdown;
    respJson["priorityBreakdown"] = priorityBreakdown;
    respJson["projects"] = projectsJson;
    respJson["upcomingTasks"] = upcomingArr;
    respJson["today"] = today;
    respJson["sortAlgorithm"] = metrics.algorithmName;

    callback(drogon::HttpResponse::newHttpJsonResponse(respJson));
}

void TaskController::getCalendarTasks(
    const drogon::HttpRequestPtr& req,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback) {
    std::lock_guard<std::mutex> lock(mutex_);

    std::string month = req->getParameter("month"); // Expected YYYY-MM
    if (month.size() < 7) {
        month = currentDate().substr(0, 7);
    }

    AlgorithmMetrics sortMetrics;
    tasks_.mergeSort(SortField::DUE_DATE, SortOrder::ASC, sortMetrics);

    Json::Value byDate(Json::objectValue);
    Json::Value monthTasks(Json::arrayValue);

    const TaskNode* cur = tasks_.head();
    while (cur != nullptr) {
        const Task& t = cur->data;
        if (t.dueDate.size() >= 7 && t.dueDate.substr(0, 7) == month) {
            if (!byDate.isMember(t.dueDate)) {
                byDate[t.dueDate] = Json::Value(Json::arrayValue);
            }
            byDate[t.dueDate].append(t.toJson());
            monthTasks.append(t.toJson());
        }
        cur = cur->next;
    }

    Json::Value respJson;
    respJson["month"] = month;
    respJson["tasksByDate"] = byDate;
    respJson["tasks"] = monthTasks;
    respJson["totalInMonth"] = static_cast<Json::UInt64>(monthTasks.size());

    callback(drogon::HttpResponse::newHttpJsonResponse(respJson));
}

} // namespace tasknova
