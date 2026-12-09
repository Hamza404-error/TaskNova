(() => {
  "use strict";

  const PALETTE = {
    primary: "#123458",
    teal: "#4E8D9C",
    sage: "#85C79A"
  };

  const state = {
    activePage: "dashboard",
    tasks: [],
    calendarDate: new Date(2026, 11, 1), // Updated dynamically from server today on load
    selectedDate: null,
    today: null,
    statusChart: null,
    priorityChart: null,
    taskModal: null
  };

  const els = {};

  function cacheElements() {
    els.navButtons = document.querySelectorAll(".nav-item-btn");
    els.pages = {
      dashboard: document.getElementById("page-dashboard"),
      tasks: document.getElementById("page-tasks"),
      calendar: document.getElementById("page-calendar")
    };
    els.pageTitle = document.getElementById("pageTitle");
    els.pageSubtitle = document.getElementById("pageSubtitle");

    // Dashboard
    els.kpiTotal = document.getElementById("kpiTotal");
    els.kpiInProgress = document.getElementById("kpiInProgress");
    els.kpiCompleted = document.getElementById("kpiCompleted");
    els.kpiCompletionRate = document.getElementById("kpiCompletionRate");
    els.kpiOverdue = document.getElementById("kpiOverdue");
    els.kpiTodoSub = document.getElementById("kpiTodoSub");
    els.projectProgressList = document.getElementById("projectProgressList");
    els.upcomingTasksBody = document.getElementById("upcomingTasksBody");

    // Tasks page
    els.searchInput = document.getElementById("searchInput");
    els.searchAlgoSelect = document.getElementById("searchAlgoSelect");
    els.sortBySelect = document.getElementById("sortBySelect");
    els.sortAlgoSelect = document.getElementById("sortAlgoSelect");
    els.sortOrderSelect = document.getElementById("sortOrderSelect");
    els.filterStatusSelect = document.getElementById("filterStatusSelect");
    els.filterPrioritySelect = document.getElementById("filterPrioritySelect");
    els.algoTelemetry = document.getElementById("algoTelemetry");
    els.tasksTableBody = document.getElementById("tasksTableBody");
    els.taskCountSummary = document.getElementById("taskCountSummary");

    // Calendar page
    els.calendarMonthLabel = document.getElementById("calendarMonthLabel");
    els.calendarGrid = document.getElementById("calendarGrid");
    els.selectedDateHeading = document.getElementById("selectedDateHeading");
    els.selectedDateTasks = document.getElementById("selectedDateTasks");
    els.btnAddTaskOnDate = document.getElementById("btnAddTaskOnDate");

    // Modal fields
    els.taskForm = document.getElementById("taskForm");
    els.taskModalLabel = document.getElementById("taskModalLabel");
    els.taskIdField = document.getElementById("taskIdField");
    els.taskTitleField = document.getElementById("taskTitleField");
    els.taskDescField = document.getElementById("taskDescField");
    els.taskProjectField = document.getElementById("taskProjectField");
    els.taskAssigneeField = document.getElementById("taskAssigneeField");
    els.taskPriorityField = document.getElementById("taskPriorityField");
    els.taskStatusField = document.getElementById("taskStatusField");
    els.taskDueDateField = document.getElementById("taskDueDateField");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function priorityBadge(priority) {
    if (priority === "High") return `<span class="tn-badge badge-priority-high">High</span>`;
    if (priority === "Medium") return `<span class="tn-badge badge-priority-medium">Medium</span>`;
    return `<span class="tn-badge badge-priority-low">Low</span>`;
  }

  function statusBadge(status) {
    if (status === "Completed") return `<span class="tn-badge badge-status-completed">Completed</span>`;
    if (status === "In Progress") return `<span class="tn-badge badge-status-progress">In Progress</span>`;
    return `<span class="tn-badge badge-status-todo">Todo</span>`;
  }

  function formatMonthParam(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  }

  async function apiFetch(url, options = {}) {
    const resp = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(data.error || `Request failed (${resp.status})`);
    }
    return data;
  }

  // ==================== Navigation (3 Pages Only) ====================
  function switchPage(page) {
    if (!els.pages[page]) return;
    state.activePage = page;

    els.navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === page);
    });
    Object.keys(els.pages).forEach((key) => {
      els.pages[key].classList.toggle("active", key === page);
    });

    const meta = {
      dashboard: ["Dashboard", "Overview of project progress, deadlines, and workload"],
      tasks: ["Tasks", "Manage tasks with C++ Linked List, Sorting, and Searching algorithms"],
      calendar: ["Calendar", "Monthly schedule of task deadlines and milestones"]
    };
    els.pageTitle.textContent = meta[page][0];
    els.pageSubtitle.textContent = meta[page][1];

    if (page === "dashboard") loadDashboard();
    if (page === "tasks") loadTasks();
    if (page === "calendar") loadCalendar();
  }

  // ==================== Dashboard (2 Diagrams Only) ====================
  async function loadDashboard() {
    try {
      const data = await apiFetch("/api/dashboard/stats");
      if (data.today && !state.today) {
        state.today = data.today;
        state.selectedDate = data.today;
        const [y, m] = data.today.split("-").map(Number);
        state.calendarDate = new Date(y, m - 1, 1);
      }

      els.kpiTotal.textContent = data.total;
      els.kpiInProgress.textContent = data.inProgress;
      els.kpiCompleted.textContent = data.completed;
      els.kpiCompletionRate.textContent = `${data.completionRate}% completion rate`;
      els.kpiOverdue.textContent = data.overdue;
      els.kpiTodoSub.textContent = `${data.todo} pending in Todo`;

      renderDashboardCharts(data.statusBreakdown, data.priorityBreakdown);
      renderProjectProgress(data.projects || []);
      renderUpcomingTasks(data.upcomingTasks || []);
    } catch (err) {
      console.error(err);
    }
  }

  function renderDashboardCharts(statusBreakdown, priorityBreakdown) {
    if (typeof Chart === "undefined") return;

    const statusCtx = document.getElementById("statusChart").getContext("2d");
    const priorityCtx = document.getElementById("priorityChart").getContext("2d");

    if (state.statusChart) state.statusChart.destroy();
    if (state.priorityChart) state.priorityChart.destroy();

    // Diagram 1: Status Doughnut
    state.statusChart = new Chart(statusCtx, {
      type: "doughnut",
      data: {
        labels: ["Todo", "In Progress", "Completed"],
        datasets: [{
          data: [statusBreakdown.todo, statusBreakdown.inProgress, statusBreakdown.completed],
          backgroundColor: [PALETTE.primary, PALETTE.teal, PALETTE.sage],
          borderColor: "#FFFFFF",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "60%",
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              boxWidth: 12,
              color: "#1B2838",
              font: { size: 12 }
            }
          }
        }
      }
    });

    // Diagram 2: Priority Bar Chart
    state.priorityChart = new Chart(priorityCtx, {
      type: "bar",
      data: {
        labels: ["High", "Medium", "Low"],
        datasets: [{
          label: "Tasks",
          data: [priorityBreakdown.high, priorityBreakdown.medium, priorityBreakdown.low],
          backgroundColor: [PALETTE.primary, PALETTE.teal, PALETTE.sage],
          borderRadius: 2,
          maxBarThickness: 56
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1, color: "#5C6B7A" },
            grid: { color: "#EAEFF5" }
          },
          x: {
            ticks: { color: "#1B2838" },
            grid: { display: false }
          }
        }
      }
    });
  }

  function renderProjectProgress(projects) {
    if (!projects.length) {
      els.projectProgressList.innerHTML = `<div class="text-muted small">No projects found.</div>`;
      return;
    }
    els.projectProgressList.innerHTML = projects.map((p) => `
      <div class="mb-3">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="fw-semibold">${escapeHtml(p.name)}</span>
          <span class="small text-muted">${p.completed}/${p.total} (${p.progress}%)</span>
        </div>
        <div class="tn-progress">
          <div class="tn-progress-bar" style="width: ${p.progress}%"></div>
        </div>
      </div>
    `).join("");
  }

  function renderUpcomingTasks(tasks) {
    if (!tasks.length) {
      els.upcomingTasksBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-3">All tasks completed.</td></tr>`;
      return;
    }
    els.upcomingTasksBody.innerHTML = tasks.map((t) => `
      <tr>
        <td class="fw-semibold">${escapeHtml(t.title)}</td>
        <td>${escapeHtml(t.project)}</td>
        <td class="text-nowrap">${priorityBadge(t.priority)}</td>
        <td class="text-nowrap">${escapeHtml(t.dueDate || "—")}</td>
        <td class="text-nowrap">${statusBadge(t.status)}</td>
      </tr>
    `).join("");
  }

  // ==================== Tasks Page ====================
  async function loadTasks() {
    const params = new URLSearchParams({
      q: els.searchInput.value.trim(),
      searchAlgo: els.searchAlgoSelect.value,
      searchField: "title",
      sortBy: els.sortBySelect.value,
      sortAlgo: els.sortAlgoSelect.value,
      order: els.sortOrderSelect.value,
      status: els.filterStatusSelect.value,
      priority: els.filterPrioritySelect.value
    });

    try {
      const data = await apiFetch(`/api/tasks?${params.toString()}`);
      state.tasks = data.tasks || [];
      renderTasksTable(state.tasks);

      const m = data.meta || {};
      els.taskCountSummary.textContent = `${m.filteredTasks ?? state.tasks.length} of ${m.totalTasks ?? state.tasks.length} tasks`;
      els.algoTelemetry.textContent =
        `Data Structure: ${m.dataStructure || "Doubly Linked List"} | ` +
        `Sort: ${m.sortAlgorithm || "Merge Sort"} (${m.sortComparisons ?? 0} comparisons, ${Number(m.sortElapsedUs || 0).toFixed(1)} µs) | ` +
        `Search: ${m.searchAlgorithm || "Linear Search"} (${m.searchComparisons ?? 0} comparisons, ${m.searchItemsScanned ?? 0} scanned, ${Number(m.searchElapsedUs || 0).toFixed(1)} µs)`;
    } catch (err) {
      els.tasksTableBody.innerHTML = `<tr><td colspan="8" class="text-center text-danger py-3">${escapeHtml(err.message)}</td></tr>`;
    }
  }

  function renderTasksTable(tasks) {
    if (!tasks.length) {
      els.tasksTableBody.innerHTML = `<tr><td colspan="8" class="text-center text-muted py-4">No matching tasks found.</td></tr>`;
      return;
    }

    els.tasksTableBody.innerHTML = tasks.map((t) => `
      <tr>
        <td class="text-muted fw-semibold">#${t.id}</td>
        <td>
          <div class="fw-semibold">${escapeHtml(t.title)}</div>
          <div class="small text-muted">${escapeHtml(t.description || "")}</div>
        </td>
        <td>${escapeHtml(t.project)}</td>
        <td>${escapeHtml(t.assignee)}</td>
        <td class="text-nowrap">${priorityBadge(t.priority)}</td>
        <td>
          <select class="form-select form-select-sm status-inline-select" data-task-id="${t.id}" style="min-width: 118px;">
            <option value="Todo" ${t.status === "Todo" ? "selected" : ""}>Todo</option>
            <option value="In Progress" ${t.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Completed" ${t.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
        </td>
        <td class="text-nowrap">${escapeHtml(t.dueDate || "—")}</td>
        <td class="text-end text-nowrap">
          <button type="button" class="btn btn-outline-primary btn-sm me-1 btn-edit-task" data-task-id="${t.id}">Edit</button>
          <button type="button" class="btn btn-outline-secondary btn-sm btn-delete-task" data-task-id="${t.id}">Delete</button>
        </td>
      </tr>
    `).join("");

    document.querySelectorAll(".status-inline-select").forEach((sel) => {
      sel.addEventListener("change", async (e) => {
        const id = Number(e.target.dataset.taskId);
        await apiFetch(`/api/tasks/${id}`, {
          method: "PUT",
          body: JSON.stringify({ status: e.target.value })
        });
        refreshCurrentAndDashboard();
      });
    });

    document.querySelectorAll(".btn-edit-task").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.taskId);
        const task = state.tasks.find((item) => item.id === id);
        if (task) openTaskModal(task);
      });
    });

    document.querySelectorAll(".btn-delete-task").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = Number(btn.dataset.taskId);
        await apiFetch(`/api/tasks/${id}`, { method: "DELETE" });
        refreshCurrentAndDashboard();
      });
    });
  }

  // ==================== Calendar Page ====================
  async function loadCalendar() {
    const monthParam = formatMonthParam(state.calendarDate);
    const monthLabel = state.calendarDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    els.calendarMonthLabel.textContent = monthLabel;

    try {
      const data = await apiFetch(`/api/calendar?month=${monthParam}`);
      const byDate = data.tasksByDate || {};
      renderCalendarGrid(state.calendarDate, byDate);

      if (!state.selectedDate || !state.selectedDate.startsWith(monthParam)) {
        state.selectedDate = state.today && state.today.startsWith(monthParam)
          ? state.today
          : `${monthParam}-01`;
      }
      renderSelectedDatePanel(state.selectedDate, byDate[state.selectedDate] || []);
    } catch (err) {
      console.error(err);
    }
  }

  function renderCalendarGrid(monthDate, byDate) {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
    let html = "";

    for (let i = 0; i < totalCells; i++) {
      let cellDateStr = "";
      let dayNum = 0;
      let isOtherMonth = false;

      if (i < firstDayOfWeek) {
        dayNum = prevMonthDays - firstDayOfWeek + 1 + i;
        isOtherMonth = true;
        const d = new Date(year, month - 1, dayNum);
        cellDateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
      } else if (i >= firstDayOfWeek + daysInMonth) {
        dayNum = i - (firstDayOfWeek + daysInMonth) + 1;
        isOtherMonth = true;
        const d = new Date(year, month + 1, dayNum);
        cellDateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
      } else {
        dayNum = i - firstDayOfWeek + 1;
        cellDateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
      }

      const dayTasks = byDate[cellDateStr] || [];
      const classes = ["cal-cell"];
      if (isOtherMonth) classes.push("other-month");
      if (state.today === cellDateStr) classes.push("is-today");
      if (state.selectedDate === cellDateStr) classes.push("is-selected");

      const visibleTasks = dayTasks.slice(0, 2).map((t) => {
        const cls = t.status === "Completed"
          ? "cal-task-completed"
          : (t.status === "In Progress" ? "cal-task-progress" : "cal-task-todo");
        return `<div class="cal-task-pill ${cls}" title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</div>`;
      }).join("");

      const moreHtml = dayTasks.length > 2
        ? `<div class="cal-more-label">+${dayTasks.length - 2} more</div>`
        : "";

      html += `
        <div class="${classes.join(" ")}" data-date="${cellDateStr}">
          <div class="cal-day-num">${dayNum}</div>
          ${visibleTasks}
          ${moreHtml}
        </div>
      `;
    }

    els.calendarGrid.innerHTML = html;

    els.calendarGrid.querySelectorAll(".cal-cell").forEach((cell) => {
      cell.addEventListener("click", () => {
        const dateStr = cell.dataset.date;
        state.selectedDate = dateStr;
        els.calendarGrid.querySelectorAll(".cal-cell").forEach((c) => {
          c.classList.toggle("is-selected", c.dataset.date === dateStr);
        });
        renderSelectedDatePanel(dateStr, byDate[dateStr] || []);
      });
    });
  }

  function renderSelectedDatePanel(dateStr, dayTasks) {
    els.selectedDateHeading.textContent = `Due on ${dateStr}`;
    if (!dayTasks.length) {
      els.selectedDateTasks.innerHTML = `<p class="text-muted small mb-0">No tasks scheduled for ${escapeHtml(dateStr)}.</p>`;
      return;
    }

    els.selectedDateTasks.innerHTML = dayTasks.map((t) => `
      <div class="card tn-card mb-2">
        <div class="card-body p-2">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div class="fw-semibold">${escapeHtml(t.title)}</div>
            ${priorityBadge(t.priority)}
          </div>
          <div class="small text-muted mt-1">${escapeHtml(t.project)} · ${escapeHtml(t.assignee)}</div>
          <div class="d-flex justify-content-between align-items-center mt-2">
            ${statusBadge(t.status)}
            <button type="button" class="btn btn-outline-primary btn-sm py-0 px-2 btn-cal-edit" data-task-id="${t.id}">Edit</button>
          </div>
        </div>
      </div>
    `).join("");

    els.selectedDateTasks.querySelectorAll(".btn-cal-edit").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.taskId);
        const task = dayTasks.find((item) => item.id === id);
        if (task) openTaskModal(task);
      });
    });
  }

  // ==================== Modal & CRUD ====================
  function openTaskModal(task = null, defaultDate = "") {
    if (task) {
      els.taskModalLabel.textContent = `Edit Task #${task.id}`;
      els.taskIdField.value = task.id;
      els.taskTitleField.value = task.title || "";
      els.taskDescField.value = task.description || "";
      els.taskProjectField.value = task.project || "Core Platform";
      els.taskAssigneeField.value = task.assignee || "";
      els.taskPriorityField.value = task.priority || "Medium";
      els.taskStatusField.value = task.status || "Todo";
      els.taskDueDateField.value = task.dueDate || "";
    } else {
      els.taskModalLabel.textContent = "New Task";
      els.taskIdField.value = "";
      els.taskTitleField.value = "";
      els.taskDescField.value = "";
      els.taskProjectField.value = "Core Platform";
      els.taskAssigneeField.value = "";
      els.taskPriorityField.value = "Medium";
      els.taskStatusField.value = "Todo";
      els.taskDueDateField.value = defaultDate || state.today || "2026-12-10";
    }
    state.taskModal.show();
  }

  async function handleSaveTask(e) {
    e.preventDefault();
    const id = els.taskIdField.value;
    const payload = {
      title: els.taskTitleField.value.trim(),
      description: els.taskDescField.value.trim(),
      project: els.taskProjectField.value.trim() || "General",
      assignee: els.taskAssigneeField.value.trim() || "Unassigned",
      priority: els.taskPriorityField.value,
      status: els.taskStatusField.value,
      dueDate: els.taskDueDateField.value
    };

    if (!payload.title) return;

    try {
      if (id) {
        await apiFetch(`/api/tasks/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload)
        });
      } else {
        await apiFetch("/api/tasks", {
          method: "POST",
          body: JSON.stringify(payload)
        });
      }
      state.taskModal.hide();
      refreshCurrentAndDashboard();
    } catch (err) {
      alert(err.message);
    }
  }

  function refreshCurrentAndDashboard() {
    if (state.activePage === "dashboard") loadDashboard();
    else if (state.activePage === "tasks") loadTasks();
    else if (state.activePage === "calendar") loadCalendar();
  }

  // ==================== Event Wiring ====================
  function bindEvents() {
    els.navButtons.forEach((btn) => {
      btn.addEventListener("click", () => switchPage(btn.dataset.page));
    });

    document.getElementById("btnNewTaskGlobal").addEventListener("click", () => {
      openTaskModal(null);
    });

    document.getElementById("btnGoTasksFromDash").addEventListener("click", () => {
      switchPage("tasks");
    });

    els.btnAddTaskOnDate.addEventListener("click", () => {
      openTaskModal(null, state.selectedDate || state.today);
    });

    document.getElementById("btnCalPrev").addEventListener("click", () => {
      state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() - 1, 1);
      loadCalendar();
    });

    document.getElementById("btnCalNext").addEventListener("click", () => {
      state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + 1, 1);
      loadCalendar();
    });

    document.getElementById("btnCalToday").addEventListener("click", () => {
      if (state.today) {
        const [y, m] = state.today.split("-").map(Number);
        state.calendarDate = new Date(y, m - 1, 1);
        state.selectedDate = state.today;
      } else {
        const now = new Date();
        state.calendarDate = new Date(now.getFullYear(), now.getMonth(), 1);
      }
      loadCalendar();
    });

    let searchTimer = null;
    els.searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(loadTasks, 180);
    });

    [
      els.searchAlgoSelect,
      els.sortBySelect,
      els.sortAlgoSelect,
      els.sortOrderSelect,
      els.filterStatusSelect,
      els.filterPrioritySelect
    ].forEach((sel) => sel.addEventListener("change", loadTasks));

    els.taskForm.addEventListener("submit", handleSaveTask);
  }

  document.addEventListener("DOMContentLoaded", () => {
    cacheElements();
    state.taskModal = new bootstrap.Modal(document.getElementById("taskModal"));
    bindEvents();
    loadDashboard();
  });
})();
