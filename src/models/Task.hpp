#pragma once

#include <json/json.h>
#include <string>

namespace tasknova {

struct Task {
    int id = 0;
    std::string title;
    std::string description;
    std::string project;
    std::string assignee;
    std::string priority = "Medium"; // High, Medium, Low
    std::string status = "Todo";     // Todo, In Progress, Completed
    std::string dueDate;             // YYYY-MM-DD
    std::string createdAt;           // YYYY-MM-DD HH:MM:SS
    std::string updatedAt;           // YYYY-MM-DD HH:MM:SS

    static int priorityRank(const std::string& p) {
        if (p == "High" || p == "high") return 3;
        if (p == "Medium" || p == "medium") return 2;
        return 1;
    }

    static int statusRank(const std::string& s) {
        if (s == "Todo" || s == "todo") return 1;
        if (s == "In Progress" || s == "in_progress" || s == "in progress") return 2;
        return 3; // Completed
    }

    static std::string normalizePriority(const std::string& p) {
        if (p == "High" || p == "high") return "High";
        if (p == "Low" || p == "low") return "Low";
        return "Medium";
    }

    static std::string normalizeStatus(const std::string& s) {
        if (s == "In Progress" || s == "in_progress" || s == "in progress") return "In Progress";
        if (s == "Completed" || s == "completed" || s == "Done" || s == "done") return "Completed";
        return "Todo";
    }

    Json::Value toJson() const {
        Json::Value obj;
        obj["id"] = id;
        obj["title"] = title;
        obj["description"] = description;
        obj["project"] = project;
        obj["assignee"] = assignee;
        obj["priority"] = priority;
        obj["status"] = status;
        obj["dueDate"] = dueDate;
        obj["createdAt"] = createdAt;
        obj["updatedAt"] = updatedAt;
        return obj;
    }

    static Task fromJson(const Json::Value& obj) {
        Task t;
        t.id = obj.get("id", 0).asInt();
        t.title = obj.get("title", "").asString();
        t.description = obj.get("description", "").asString();
        t.project = obj.get("project", "General").asString();
        t.assignee = obj.get("assignee", "Unassigned").asString();
        t.priority = normalizePriority(obj.get("priority", "Medium").asString());
        t.status = normalizeStatus(obj.get("status", "Todo").asString());
        t.dueDate = obj.get("dueDate", "").asString();
        t.createdAt = obj.get("createdAt", "").asString();
        t.updatedAt = obj.get("updatedAt", "").asString();
        return t;
    }
};

} // namespace tasknova
