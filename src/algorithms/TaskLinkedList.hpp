#pragma once

#include "models/Task.hpp"
#include <cstddef>
#include <optional>
#include <string>
#include <vector>

namespace tasknova {

enum class SortField {
    DUE_DATE,
    PRIORITY,
    TITLE,
    STATUS,
    PROJECT,
    CREATED_AT,
    ID
};

enum class SortOrder {
    ASC,
    DESC
};

enum class SortAlgorithm {
    MERGE_SORT,
    QUICK_SORT,
    INSERTION_SORT
};

enum class SearchAlgorithm {
    LINEAR_SEARCH,
    BINARY_SEARCH
};

struct AlgorithmMetrics {
    std::string algorithmName;
    std::size_t comparisons = 0;
    std::size_t itemsScanned = 0;
    double elapsedUs = 0.0;
};

struct TaskNode {
    Task data;
    TaskNode* prev = nullptr;
    TaskNode* next = nullptr;

    explicit TaskNode(const Task& task) : data(task) {}
};

/**
 * Doubly Linked List managing Task records along with in-place
 * sorting (Merge Sort, Quick Sort, Insertion Sort) and searching
 * (Linear Search, Binary Search) algorithms.
 */
class TaskLinkedList {
public:
    TaskLinkedList() = default;
    ~TaskLinkedList();

    TaskLinkedList(const TaskLinkedList&) = delete;
    TaskLinkedList& operator=(const TaskLinkedList&) = delete;
    TaskLinkedList(TaskLinkedList&& other) noexcept;
    TaskLinkedList& operator=(TaskLinkedList&& other) noexcept;

    // Core Linked List operations
    void append(const Task& task);
    void prepend(const Task& task);
    bool removeById(int id);
    Task* findNodeById(int id);
    const Task* findNodeById(int id) const;
    bool updateById(int id, const Task& updated);
    void clear();

    std::size_t size() const { return size_; }
    bool empty() const { return size_ == 0; }
    TaskNode* head() const { return head_; }
    TaskNode* tail() const { return tail_; }

    std::vector<Task> toVector() const;
    Json::Value toJsonArray() const;

    // Sorting algorithms operating on the Linked List
    void sort(SortField field, SortOrder order, SortAlgorithm algo, AlgorithmMetrics& metrics);
    void mergeSort(SortField field, SortOrder order, AlgorithmMetrics& metrics);
    void quickSort(SortField field, SortOrder order, AlgorithmMetrics& metrics);
    void insertionSort(SortField field, SortOrder order, AlgorithmMetrics& metrics);

    // Searching algorithms operating on Linked List tasks
    std::vector<Task> search(
        const std::string& query,
        SearchAlgorithm algo,
        SortField binaryField,
        const std::string& statusFilter,
        const std::string& priorityFilter,
        const std::string& projectFilter,
        AlgorithmMetrics& metrics) const;

    std::vector<Task> linearSearch(
        const std::string& query,
        const std::string& statusFilter,
        const std::string& priorityFilter,
        const std::string& projectFilter,
        AlgorithmMetrics& metrics) const;

    std::vector<Task> binarySearch(
        const std::string& query,
        SortField field,
        const std::string& statusFilter,
        const std::string& priorityFilter,
        const std::string& projectFilter,
        AlgorithmMetrics& metrics) const;

    std::optional<Task> binarySearchById(int id, AlgorithmMetrics& metrics) const;

    // Parsing helpers
    static SortField parseSortField(const std::string& s);
    static SortOrder parseSortOrder(const std::string& s);
    static SortAlgorithm parseSortAlgorithm(const std::string& s);
    static SearchAlgorithm parseSearchAlgorithm(const std::string& s);

private:
    TaskNode* head_ = nullptr;
    TaskNode* tail_ = nullptr;
    std::size_t size_ = 0;

    static std::string toLower(const std::string& s);
    static int compareTasks(const Task& a, const Task& b, SortField field, SortOrder order, std::size_t& comparisons);
    static bool matchesFilters(
        const Task& task,
        const std::string& statusFilter,
        const std::string& priorityFilter,
        const std::string& projectFilter);

    // Merge Sort helpers
    static TaskNode* splitMiddle(TaskNode* source);
    static TaskNode* mergeSorted(TaskNode* first, TaskNode* second, SortField field, SortOrder order, std::size_t& comparisons);
    static TaskNode* mergeSortRec(TaskNode* node, SortField field, SortOrder order, std::size_t& comparisons);

    // Quick Sort helpers
    static TaskNode* partitionList(TaskNode* low, TaskNode* high, SortField field, SortOrder order, std::size_t& comparisons);
    static void quickSortRec(TaskNode* low, TaskNode* high, SortField field, SortOrder order, std::size_t& comparisons);
};

} // namespace tasknova
