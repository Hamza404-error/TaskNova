#include "algorithms/TaskLinkedList.hpp"

#include <algorithm>
#include <cctype>
#include <chrono>
#include <utility>

namespace tasknova {

// ============================================================================
// [PART 1 - Hamza Hany]: Memory Management & Basic CRUD Operations
// - Destructor & Move Semantics: Prevents memory leaks and transfers ownership in O(1)
// - append / prepend: O(1) insertion using head_ and tail_ pointers
// - removeById / findNodeById / updateById: O(n) traversal to safely update links
// ============================================================================

TaskLinkedList::~TaskLinkedList() {
    clear();
}

TaskLinkedList::TaskLinkedList(TaskLinkedList&& other) noexcept
    : head_(other.head_), tail_(other.tail_), size_(other.size_) {
    other.head_ = nullptr;
    other.tail_ = nullptr;
    other.size_ = 0;
}

TaskLinkedList& TaskLinkedList::operator=(TaskLinkedList&& other) noexcept {
    if (this != &other) {
        clear();
        head_ = other.head_;
        tail_ = other.tail_;
        size_ = other.size_;
        other.head_ = nullptr;
        other.tail_ = nullptr;
        other.size_ = 0;
    }
    return *this;
}

void TaskLinkedList::clear() {
    TaskNode* current = head_;
    while (current != nullptr) {
        TaskNode* next = current->next;
        delete current;
        current = next;
    }
    head_ = nullptr;
    tail_ = nullptr;
    size_ = 0;
}

void TaskLinkedList::append(const Task& task) {
    auto* node = new TaskNode(task);
    if (tail_ == nullptr) {
        head_ = node;
        tail_ = node;
    } else {
        tail_->next = node;
        node->prev = tail_;
        tail_ = node;
    }
    ++size_;
}

void TaskLinkedList::prepend(const Task& task) {
    auto* node = new TaskNode(task);
    if (head_ == nullptr) {
        head_ = node;
        tail_ = node;
    } else {
        node->next = head_;
        head_->prev = node;
        head_ = node;
    }
    ++size_;
}

bool TaskLinkedList::removeById(int id) {
    TaskNode* current = head_;
    while (current != nullptr) {
        if (current->data.id == id) {
            if (current->prev != nullptr) {
                current->prev->next = current->next;
            } else {
                head_ = current->next;
            }
            if (current->next != nullptr) {
                current->next->prev = current->prev;
            } else {
                tail_ = current->prev;
            }
            delete current;
            --size_;
            return true;
        }
        current = current->next;
    }
    return false;
}

Task* TaskLinkedList::findNodeById(int id) {
    TaskNode* current = head_;
    while (current != nullptr) {
        if (current->data.id == id) {
            return &current->data;
        }
        current = current->next;
    }
    return nullptr;
}

const Task* TaskLinkedList::findNodeById(int id) const {
    const TaskNode* current = head_;
    while (current != nullptr) {
        if (current->data.id == id) {
            return &current->data;
        }
        current = current->next;
    }
    return nullptr;
}

bool TaskLinkedList::updateById(int id, const Task& updated) {
    Task* existing = findNodeById(id);
    if (existing == nullptr) {
        return false;
    }
    *existing = updated;
    existing->id = id;
    return true;
}

// ============================================================================
// [PART 2 - Mohamed Gamal]: Data Conversion, Unified Comparator & Filtering
// - toVector / toJsonArray: Converts linked nodes into contiguous vector or JSON
// - compareTasks: Unified comparator for all SortFields + ID tie-breaker + ASC/DESC
// - matchesFilters & sort: Case-insensitive filtering and sorting algorithm dispatcher
// ============================================================================

std::vector<Task> TaskLinkedList::toVector() const {
    std::vector<Task> result;
    result.reserve(size_);
    const TaskNode* current = head_;
    while (current != nullptr) {
        result.push_back(current->data);
        current = current->next;
    }
    return result;
}

Json::Value TaskLinkedList::toJsonArray() const {
    Json::Value arr(Json::arrayValue);
    const TaskNode* current = head_;
    while (current != nullptr) {
        arr.append(current->data.toJson());
        current = current->next;
    }
    return arr;
}

std::string TaskLinkedList::toLower(const std::string& s) {
    std::string out = s;
    std::transform(out.begin(), out.end(), out.begin(), [](unsigned char c) {
        return static_cast<char>(std::tolower(c));
    });
    return out;
}

int TaskLinkedList::compareTasks(
    const Task& a,
    const Task& b,
    SortField field,
    SortOrder order,
    std::size_t& comparisons) {
    ++comparisons;
    int cmp = 0;

    switch (field) {
    case SortField::DUE_DATE: {
        // Empty due dates sink to the end in ascending order
        if (a.dueDate.empty() && !b.dueDate.empty()) cmp = 1;
        else if (!a.dueDate.empty() && b.dueDate.empty()) cmp = -1;
        else if (a.dueDate < b.dueDate) cmp = -1;
        else if (a.dueDate > b.dueDate) cmp = 1;
        break;
    }
    case SortField::PRIORITY: {
        int pa = Task::priorityRank(a.priority);
        int pb = Task::priorityRank(b.priority);
        cmp = (pa < pb) ? -1 : (pa > pb ? 1 : 0);
        break;
    }
    case SortField::TITLE: {
        std::string ta = toLower(a.title);
        std::string tb = toLower(b.title);
        cmp = (ta < tb) ? -1 : (ta > tb ? 1 : 0);
        break;
    }
    case SortField::STATUS: {
        int sa = Task::statusRank(a.status);
        int sb = Task::statusRank(b.status);
        cmp = (sa < sb) ? -1 : (sa > sb ? 1 : 0);
        break;
    }
    case SortField::PROJECT: {
        std::string pa = toLower(a.project);
        std::string pb = toLower(b.project);
        cmp = (pa < pb) ? -1 : (pa > pb ? 1 : 0);
        break;
    }
    case SortField::CREATED_AT: {
        cmp = (a.createdAt < b.createdAt) ? -1 : (a.createdAt > b.createdAt ? 1 : 0);
        break;
    }
    case SortField::ID: {
        cmp = (a.id < b.id) ? -1 : (a.id > b.id) ? 1 : 0);
        break;
    }
    }

    if (cmp == 0 && field != SortField::ID) {
        cmp = (a.id < b.id) ? -1 : (a.id > b.id ? 1 : 0);
    }

    return (order == SortOrder::DESC) ? -cmp : cmp;
}

bool TaskLinkedList::matchesFilters(
    const Task& task,
    const std::string& statusFilter,
    const std::string& priorityFilter,
    const std::string& projectFilter) {
    if (!statusFilter.empty() && statusFilter != "All" && toLower(task.status) != toLower(statusFilter)) {
        return false;
    }
    if (!priorityFilter.empty() && priorityFilter != "All" && toLower(task.priority) != toLower(priorityFilter)) {
        return false;
    }
    if (!projectFilter.empty() && projectFilter != "All" && toLower(task.project) != toLower(projectFilter)) {
        return false;
    }
    return true;
}

void TaskLinkedList::sort(SortField field, SortOrder order, SortAlgorithm algo, AlgorithmMetrics& metrics) {
    switch (algo) {
    case SortAlgorithm::QUICK_SORT:
        quickSort(field, order, metrics);
        break;
    case SortAlgorithm::INSERTION_SORT:
        insertionSort(field, order, metrics);
        break;
    case SortAlgorithm::MERGE_SORT:
    default:
        mergeSort(field, order, metrics);
        break;
    }
}

// ============================================================================
// [PART 3 - Saeed]: Merge Sort (In-Place Doubly Linked List - O(n log n))
// - splitMiddle: Uses Fast & Slow pointers to divide the list into two halves
// - mergeSorted: Re-links next/prev pointers in sorted order without copying data
// - mergeSort: Guarantees O(n log n) time in all cases + chrono benchmarking
// ============================================================================

TaskNode* TaskLinkedList::splitMiddle(TaskNode* source) {
    TaskNode* fast = source;
    TaskNode* slow = source;
    while (fast->next != nullptr && fast->next->next != nullptr) {
        fast = fast->next->next;
        slow = slow->next;
    }
    TaskNode* second = slow->next;
    slow->next = nullptr;
    if (second != nullptr) {
        second->prev = nullptr;
    }
    return second;
}

TaskNode* TaskLinkedList::mergeSorted(
    TaskNode* first,
    TaskNode* second,
    SortField field,
    SortOrder order,
    std::size_t& comparisons) {
    if (first == nullptr) return second;
    if (second == nullptr) return first;

    TaskNode dummy(Task{});
    TaskNode* current = &dummy;

    while (first != nullptr && second != nullptr) {
        if (compareTasks(first->data, second->data, field, order, comparisons) <= 0) {
            current->next = first;
            first->prev = current;
            first = first->next;
        } else {
            current->next = second;
            second->prev = current;
            second = second->next;
        }
        current = current->next;
    }

    TaskNode* remainder = (first != nullptr) ? first : second;
    current->next = remainder;
    if (remainder != nullptr) {
        remainder->prev = current;
    }

    TaskNode* result = dummy.next;
    if (result != nullptr) {
        result->prev = nullptr;
    }
    return result;
}

TaskNode* TaskLinkedList::mergeSortRec(
    TaskNode* node,
    SortField field,
    SortOrder order,
    std::size_t& comparisons) {
    if (node == nullptr || node->next == nullptr) {
        return node;
    }
    TaskNode* second = splitMiddle(node);
    node = mergeSortRec(node, field, order, comparisons);
    second = mergeSortRec(second, field, order, comparisons);
    return mergeSorted(node, second, field, order, comparisons);
}

void TaskLinkedList::mergeSort(SortField field, SortOrder order, AlgorithmMetrics& metrics) {
    auto start = std::chrono::high_resolution_clock::now();
    metrics.algorithmName = "Merge Sort (Linked List)";
    metrics.comparisons = 0;
    metrics.itemsScanned = size_;

    if (head_ != nullptr && head_->next != nullptr) {
        head_ = mergeSortRec(head_, field, order, metrics.comparisons);
        TaskNode* cur = head_;
        while (cur->next != nullptr) {
            cur = cur->next;
        }
        tail_ = cur;
    }

    auto end = std::chrono::high_resolution_clock::now();
    metrics.elapsedUs = std::chrono::duration<double, std::micro>(end - start).count();
}

// ============================================================================
// [PART 4 - Ahmed Hosseini]: Quick Sort & Insertion Sort (Doubly Linked List)
// - Quick Sort: Picks tail as pivot and swaps node data (std::swap) for partitioning
// - Insertion Sort: Detaches nodes and re-links them into a sorted list in O(1) space
// ============================================================================

TaskNode* TaskLinkedList::partitionList(
    TaskNode* low,
    TaskNode* high,
    SortField field,
    SortOrder order,
    std::size_t& comparisons) {
    const Task pivot = high->data;
    TaskNode* i = low->prev;

    for (TaskNode* j = low; j != high; j = j->next) {
        if (compareTasks(j->data, pivot, field, order, comparisons) <= 0) {
            i = (i == nullptr) ? low : i->next;
            std::swap(i->data, j->data);
        }
    }
    i = (i == nullptr) ? low : i->next;
    std::swap(i->data, high->data);
    return i;
}

void TaskLinkedList::quickSortRec(
    TaskNode* low,
    TaskNode* high,
    SortField field,
    SortOrder order,
    std::size_t& comparisons) {
    if (high != nullptr && low != high && low != high->next) {
        TaskNode* p = partitionList(low, high, field, order, comparisons);
        if (p->prev != nullptr && p != low) {
            quickSortRec(low, p->prev, field, order, comparisons);
        }
        if (p->next != nullptr && p != high) {
            quickSortRec(p->next, high, field, order, comparisons);
        }
    }
}

void TaskLinkedList::quickSort(SortField field, SortOrder order, AlgorithmMetrics& metrics) {
    auto start = std::chrono::high_resolution_clock::now();
    metrics.algorithmName = "Quick Sort (Linked List)";
    metrics.comparisons = 0;
    metrics.itemsScanned = size_;

    if (head_ != nullptr && head_->next != nullptr) {
        quickSortRec(head_, tail_, field, order, metrics.comparisons);
    }

    auto end = std::chrono::high_resolution_clock::now();
    metrics.elapsedUs = std::chrono::duration<double, std::micro>(end - start).count();
}

void TaskLinkedList::insertionSort(SortField field, SortOrder order, AlgorithmMetrics& metrics) {
    auto start = std::chrono::high_resolution_clock::now();
    metrics.algorithmName = "Insertion Sort (Linked List)";
    metrics.comparisons = 0;
    metrics.itemsScanned = size_;

    if (head_ != nullptr && head_->next != nullptr) {
        TaskNode* sorted = nullptr;
        TaskNode* current = head_;
        while (current != nullptr) {
            TaskNode* next = current->next;
            current->prev = nullptr;
            current->next = nullptr;

            if (sorted == nullptr || compareTasks(current->data, sorted->data, field, order, metrics.comparisons) <= 0) {
                current->next = sorted;
                if (sorted != nullptr) {
                    sorted->prev = current;
                }
                sorted = current;
            } else {
                TaskNode* probe = sorted;
                while (probe->next != nullptr &&
                       compareTasks(probe->next->data, current->data, field, order, metrics.comparisons) < 0) {
                    probe = probe->next;
                }
                current->next = probe->next;
                if (probe->next != nullptr) {
                    probe->next->prev = current;
                }
                probe->next = current;
                current->prev = probe;
            }
            current = next;
        }
        head_ = sorted;
        TaskNode* cur = head_;
        while (cur != nullptr && cur->next != nullptr) {
            cur = cur->next;
        }
        tail_ = cur;
    }

    auto end = std::chrono::high_resolution_clock::now();
    metrics.elapsedUs = std::chrono::duration<double, std::micro>(end - start).count();
}

// ============================================================================
// [PART 5 - Ahmed Islam]: Searching Algorithms (Linear & Binary) & String Parsers
// - linearSearch: O(n) sequential scan matching substrings across task fields
// - binarySearch / binarySearchById: Copies & sorts into std::vector first (O(n log n))
//   since Linked Lists lack O(1) random access, then performs lower-bound binary search
// - parse*: Helper functions mapping string inputs to Enum values
// ============================================================================

std::vector<Task> TaskLinkedList::search(
    const std::string& query,
    SearchAlgorithm algo,
    SortField binaryField,
    const std::string& statusFilter,
    const std::string& priorityFilter,
    const std::string& projectFilter,
    AlgorithmMetrics& metrics) const {
    if (algo == SearchAlgorithm::BINARY_SEARCH && !query.empty()) {
        return binarySearch(query, binaryField, statusFilter, priorityFilter, projectFilter, metrics);
    }
    return linearSearch(query, statusFilter, priorityFilter, projectFilter, metrics);
}

std::vector<Task> TaskLinkedList::linearSearch(
    const std::string& query,
    const std::string& statusFilter,
    const std::string& priorityFilter,
    const std::string& projectFilter,
    AlgorithmMetrics& metrics) const {
    auto start = std::chrono::high_resolution_clock::now();
    metrics.algorithmName = "Linear Search (Linked List)";
    metrics.comparisons = 0;
    metrics.itemsScanned = 0;

    const std::string q = toLower(query);
    std::vector<Task> results;

    const TaskNode* current = head_;
    while (current != nullptr) {
        ++metrics.itemsScanned;
        const Task& t = current->data;

        bool textMatch = q.empty();
        if (!textMatch) {
            ++metrics.comparisons;
            const std::string idStr = std::to_string(t.id);
            if (toLower(t.title).find(q) != std::string::npos ||
                toLower(t.description).find(q) != std::string::npos ||
                toLower(t.project).find(q) != std::string::npos ||
                toLower(t.assignee).find(q) != std::string::npos ||
                toLower(t.dueDate).find(q) != std::string::npos ||
                idStr == q) {
                textMatch = true;
            }
        }

        if (textMatch && matchesFilters(t, statusFilter, priorityFilter, projectFilter)) {
            results.push_back(t);
        }
        current = current->next;
    }

    auto end = std::chrono::high_resolution_clock::now();
    metrics.elapsedUs = std::chrono::duration<double, std::micro>(end - start).count();
    return results;
}

std::vector<Task> TaskLinkedList::binarySearch(
    const std::string& query,
    SortField field,
    const std::string& statusFilter,
    const std::string& priorityFilter,
    const std::string& projectFilter,
    AlgorithmMetrics& metrics) const {
    auto start = std::chrono::high_resolution_clock::now();
    metrics.algorithmName = "Binary Search (Sorted Index)";
    metrics.comparisons = 0;
    metrics.itemsScanned = size_;

    std::vector<Task> sorted = toVector();
    const SortField searchField = (field == SortField::TITLE || field == SortField::PROJECT || field == SortField::DUE_DATE || field == SortField::ID)
        ? field
        : SortField::TITLE;

    auto extractKey = [searchField](const Task& t) -> std::string {
        switch (searchField) {
        case SortField::PROJECT:
            return toLower(t.project);
        case SortField::DUE_DATE:
            return toLower(t.dueDate);
        case SortField::ID:
            return std::to_string(t.id);
        case SortField::TITLE:
        default:
            return toLower(t.title);
        }
    };

    std::sort(sorted.begin(), sorted.end(), [&extractKey](const Task& a, const Task& b) {
        return extractKey(a) < extractKey(b);
    });

    const std::string q = toLower(query);
    std::vector<Task> results;

    if (!sorted.empty() && !q.empty()) {
        // Lower-bound binary search for prefix match on sorted keys
        std::size_t low = 0;
        std::size_t high = sorted.size();
        while (low < high) {
            std::size_t mid = low + (high - low) / 2;
            ++metrics.comparisons;
            if (extractKey(sorted[mid]) < q) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }

        // Collect contiguous matching prefix items starting at lower bound
        for (std::size_t idx = low; idx < sorted.size(); ++idx) {
            ++metrics.comparisons;
            const std::string key = extractKey(sorted[idx]);
            if (key.rfind(q, 0) != 0) {
                break;
            }
            if (matchesFilters(sorted[idx], statusFilter, priorityFilter, projectFilter)) {
                results.push_back(sorted[idx]);
            }
        }
    }

    auto end = std::chrono::high_resolution_clock::now();
    metrics.elapsedUs = std::chrono::duration<double, std::micro>(end - start).count();
    return results;
}

std::optional<Task> TaskLinkedList::binarySearchById(int id, AlgorithmMetrics& metrics) const {
    auto start = std::chrono::high_resolution_clock::now();
    metrics.algorithmName = "Binary Search by ID";
    metrics.comparisons = 0;
    metrics.itemsScanned = size_;

    std::vector<Task> sorted = toVector();
    std::sort(sorted.begin(), sorted.end(), [](const Task& a, const Task& b) {
        return a.id < b.id;
    });

    std::size_t low = 0;
    std::size_t high = sorted.size();
    std::optional<Task> found;

    while (low < high) {
        std::size_t mid = low + (high - low) / 2;
        ++metrics.comparisons;
        if (sorted[mid].id == id) {
            found = sorted[mid];
            break;
        } else if (sorted[mid].id < id) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }

    auto end = std::chrono::high_resolution_clock::now();
    metrics.elapsedUs = std::chrono::duration<double, std::micro>(end - start).count();
    return found;
}

SortField TaskLinkedList::parseSortField(const std::string& s) {
    const std::string v = toLower(s);
    if (v == "priority") return SortField::PRIORITY;
    if (v == "title") return SortField::TITLE;
    if (v == "status") return SortField::STATUS;
    if (v == "project") return SortField::PROJECT;
    if (v == "createdat" || v == "created_at") return SortField::CREATED_AT;
    if (v == "id") return SortField::ID;
    return SortField::DUE_DATE;
}

SortOrder TaskLinkedList::parseSortOrder(const std::string& s) {
    return (toLower(s) == "desc") ? SortOrder::DESC : SortOrder::ASC;
}

SortAlgorithm TaskLinkedList::parseSortAlgorithm(const std::string& s) {
    const std::string v = toLower(s);
    if (v == "quick" || v == "quicksort" || v == "quick_sort") return SortAlgorithm::QUICK_SORT;
    if (v == "insertion" || v == "insertionsort" || v == "insertion_sort") return SortAlgorithm::INSERTION_SORT;
    return SortAlgorithm::MERGE_SORT;
}

SearchAlgorithm TaskLinkedList::parseSearchAlgorithm(const std::string& s) {
    const std::string v = toLower(s);
    if (v == "binary" || v == "binarysearch" || v == "binary_search") return SearchAlgorithm::BINARY_SEARCH;
    return SearchAlgorithm::LINEAR_SEARCH;
}

} // namespace tasknova⃁