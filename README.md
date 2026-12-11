# TaskNova — Data Structures & Algorithms Task Management System

**TaskNova** is a full-stack web application built with **C++** (powered by the **Drogon** web framework) and a vanilla **HTML/CSS/JavaScript** frontend. The project is designed as a practical application of **Data Structures and Algorithms**, implementing a custom **Doubly Linked List** from scratch as the core storage engine alongside multiple sorting and searching algorithms with real-time performance benchmarking.

---

## Team Members

| Name | Student ID | Assigned Module |
| :--- | :---: | :--- |
| **Hamza Hany Mohamed** | `25030126` | Memory Management (RAII, Move Semantics) & Basic CRUD Operations |
| **Mohamed Gamal Ahmed** | `25030179` | Data Serialization (Vector/JSON), Unified Comparator & Filtering |
| **Alsaeed Mohamed Mahmoud** | `25030508` | In-Place Doubly Linked List Merge Sort & Benchmarking |
| **Ahmed Mohamed Husseini** | `25030323` | Doubly Linked List Quick Sort & Insertion Sort |
| **Ahmed Islam Gamal** | `25030542` | Searching Algorithms (Linear Search, Binary Search) & Input Parsers |

---

## Project Architecture & Features

### 1. Core Data Structure (`TaskLinkedList`)
* **Custom Doubly Linked List:** Implemented without relying on `std::list`, featuring `head_`, `tail_`, and `size_` pointers for $O(1)$ insertion at both ends (`append` / `prepend`) and safe $O(n)$ node deletion (`removeById`).
* **Modern C++ Memory Management:** Implements a custom destructor (`clear()`) to prevent memory leaks, as well as **Move Constructor** and **Move Assignment** operators for $O(1)$ ownership transfer.

### 2. Sorting Algorithms (with Live Metrics)
All sorting algorithms operate directly on the Doubly Linked List and measure execution time in microseconds (`std::chrono`), total comparisons, and items scanned:
* **Merge Sort ($O(n \log n)$):** Uses the *Fast & Slow Pointer* technique (`splitMiddle`) to divide the list and re-links `next`/`prev` pointers in place without copying task objects.
* **Quick Sort ($O(n \log n)$ avg):** Partitions the doubly linked list using the tail node as a pivot and swaps task payloads.
* **Insertion Sort ($O(n^2)$ avg, $O(n)$ best):** Detaches nodes and re-links them into a sorted sub-list using $O(1)$ auxiliary space.

### 3. Searching & Filtering
* **Linear Search ($O(n)$):** Scans nodes sequentially with case-insensitive substring matching across title, description, project, assignee, due date, and ID.
* **Binary Search ($O(\log n)$ lookup / $O(n \log n)$ index prep):** Converts the linked list into a contiguous `std::vector` and sorts by the target key to enable lower-bound prefix matching and fast ID lookups.
* **Multi-Criteria Filtering:** Filters tasks dynamically by **Status**, **Priority**, and **Project**.

### 4. Backend & Persistence
* **RESTful API:** Built using **Drogon** (`TaskController`) to handle CRUD, sorting, and searching endpoints.
* **JSON Storage:** Persists tasks automatically to `data/tasks.json` using **JsonCpp**.

---

## Directory Structure

```text
TaskNova/
├── CMakeLists.txt              # Main CMake build configuration
├── config.json                 # Drogon server configuration (port, threads, document root)
├── data/
│   └── tasks.json              # Persistent JSON task database
├── public/                     # Frontend static assets
│   ├── index.html              # Main web interface
│   ├── css/style.css           # Styling
│   └── js/app.js               # Frontend API integration & metrics display
└── src/
    ├── main.cpp                # Application entry point
    ├── models/
    │   └── Task.hpp            # Task struct & ranking helpers
    ├── algorithms/
    │   ├── TaskLinkedList.hpp  # Doubly Linked List & algorithm declarations
    │   └── TaskLinkedList.cpp  # Core data structure & algorithm implementations
    └── controllers/
        ├── TaskController.hpp  # HTTP API controller header
        └── TaskController.cpp  # HTTP routes & JSON persistence logic

Prerequisites & How to Run
Prerequisites
C++ Compiler supporting C++17 or later (MSVC 2022/2026 on Windows, or GCC/Clang on Linux)

CMake (version 3.15 or higher)

Ninja or Make build system

Dependencies: drogon, trantor, jsoncpp, openssl, zlib, c-ares, brotli (installed via vcpkg or system package manager)

Method 1: Quick Run (Windows Pre-compiled Build)
If you already have the compiled build/ folder containing tasknova.exe and its required .dll files:

Open PowerShell or Command Prompt in the project root directory (TaskNova/):

PowerShell
cd path\to\TaskNova
Run the server executable from the root directory (so it can load config.json, public/, and data/tasks.json):

PowerShell
.\build\tasknova.exe
Open your web browser and go to:

Plaintext
[http://127.0.0.1:8080](http://127.0.0.1:8080)
(Note: Check listeners in config.json if a different port is configured).

Method 2: Build from Source (CMake + vcpkg)
Step 1: Clone the Repository
Bash
git clone [https://github.com/hamza404-error/tasknova.git](https://github.com/hamza404-error/tasknova.git)
cd tasknova
Step 2: Configure & Build with CMake
On Windows (using vcpkg & Ninja):

PowerShell
cmake -B build -S . -G Ninja -DCMAKE_TOOLCHAIN_FILE="C:/vcpkg/scripts/buildsystems/vcpkg.cmake"
cmake --build build
On Linux / Ubuntu / WSL:

Bash
cmake -B build -S . -DCMAKE_TOOLCHAIN_FILE="$VCPKG_ROOT/scripts/buildsystems/vcpkg.cmake"
cmake --build build -j$(nproc)
Step 3: Start the Server
Make sure your terminal is in the root tasknova/ directory (not inside build/), then run:

Windows:

PowerShell
.\build\tasknova.exe
Linux / WSL:

Bash
./build/tasknova
Step 4: Access the Application
Open your browser and visit http://localhost:8080 to interact with the TaskNova dashboard, test the sorting/searching algorithms, and inspect live execution metrics.

Troubleshooting
404 Not Found on / or Missing Tasks: Ensure you run ./build/tasknova.exe from the project root directory (TaskNova/) rather than cd build first, because Drogon resolves ./public and ./data/tasks.json relative to the working directory.

Port Already in Use: Edit config.json and change the "port" value under "listeners" (e.g., from 8080 to 8848), then restart the executable.