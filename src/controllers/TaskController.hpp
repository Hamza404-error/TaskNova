#pragma once

#include "algorithms/TaskLinkedList.hpp"
#include <drogon/HttpController.h>
#include <mutex>
#include <string>

namespace tasknova {

class TaskController : public drogon::HttpController<TaskController> {
public:
    TaskController();

    METHOD_LIST_BEGIN
    ADD_METHOD_TO(TaskController::getTasks, "/api/tasks", drogon::Get);
    ADD_METHOD_TO(TaskController::getTaskById, "/api/tasks/{1}", drogon::Get);
    ADD_METHOD_TO(TaskController::createTask, "/api/tasks", drogon::Post);
    ADD_METHOD_TO(TaskController::updateTask, "/api/tasks/{1}", drogon::Put);
    ADD_METHOD_TO(TaskController::deleteTask, "/api/tasks/{1}", drogon::Delete);
    ADD_METHOD_TO(TaskController::getDashboardStats, "/api/dashboard/stats", drogon::Get);
    ADD_METHOD_TO(TaskController::getCalendarTasks, "/api/calendar", drogon::Get);
    METHOD_LIST_END

    void getTasks(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback);

    void getTaskById(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback,
        int id);

    void createTask(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback);

    void updateTask(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback,
        int id);

    void deleteTask(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback,
        int id);

    void getDashboardStats(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback);

    void getCalendarTasks(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback);

private:
    mutable std::mutex mutex_;
    TaskLinkedList tasks_;
    int nextId_ = 1;
    std::string storagePath_ = "data/tasks.json";

    void loadFromDisk();
    void saveToDisk() const;
    void seedDefaultTasks();
    static std::string currentTimestamp();
    static std::string currentDate();
    static drogon::HttpResponsePtr makeErrorResponse(
        drogon::HttpStatusCode code,
        const std::string& message);
};

} // namespace tasknova
