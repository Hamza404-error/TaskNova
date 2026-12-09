/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'electric-violet': '#7C3AED',
        'on-electric-violet': '#FFFFFF',
        'electric-violet-hover': '#6D28D9',
        'on-electric-violet-hover': '#FFFFFF',
        'warm-amber': '#F59E0B',
        'on-warm-amber': '#191C23',
        'surface': '#0F1115',
        'on-surface': '#EFF0FA',
        'surface-container-low': '#13161C',
        'on-surface-container-low': '#E0E2EC',
        'surface-container': '#181B22',
        'on-surface-container': '#EFF0FA',
        'surface-container-high': '#1F232D',
        'on-surface-container-high': '#FFFFFF',
        'surface-container-highest': '#262A36',
        'on-surface-container-highest': '#FFFFFF',
        'on-surface-muted': '#8E9099',
        'on-surface-subtle': '#A9ABB4',
        'outline': '#262A34',
        'outline-variant': '#343946',
        'success': '#059669',
        'on-success': '#1C1C1C',
        'warning': '#F59E0B',
        'on-warning': '#191C23',
        'error': '#DC2626',
        'on-error': '#FFFFFF',
        'info': '#2563EB',
        'on-info': '#FFFFFF',
        'violet-tint': '#23193D',
        'on-violet-tint': '#C4B5FD',
        'amber-tint': '#2B200D',
        'on-amber-tint': '#FCD34D',
        'emerald-tint': '#0E2921',
        'on-emerald-tint': '#6EE7B7',
        'sky-tint': '#132238',
        'on-sky-tint': '#93C5FD',
        'rose-tint': '#31161D',
        'on-rose-tint': '#FDA4AF',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'DEFAULT': '8px',
        'md': '10px',
        'lg': '12px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '12px',
        'gutter-lg': '16px',
        'gutter-xl': '24px',
        'section': '32px',
      },
      fontFamily: {
        'display': ['"Plus Jakarta Sans"', 'sans-serif'],
        'headline': ['"Plus Jakarta Sans"', 'sans-serif'],
        'title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'label': ['"Plus Jakarta Sans"', 'sans-serif'],
        'mono': ['"Geist Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.75px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['22px', { lineHeight: '28px', letterSpacing: '-0.4px', fontWeight: '600' }],
        'headline-md': ['18px', { lineHeight: '24px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'title-md': ['15px', { lineHeight: '22px', letterSpacing: '-0.15px', fontWeight: '600' }],
        'title-sm': ['14px', { lineHeight: '20px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.1px', fontWeight: '500' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.2px', fontWeight: '500' }],
        'mono-sm': ['11px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'drawer-enter': '240ms',
        'drawer-exit': '160ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'drawer-enter': '0ms',
        'drawer-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.2, 0, 0, 1)',
        'drawer-enter': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'drawer-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
};

document.addEventListener('DOMContentLoaded', function () {
  const TEAM = {
    elena: { name: 'Elena Vance', avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrCkXxStvsIBYqd5BCJsvjukz-uKNB642xyT5unNA8ZfqnOIDPzIvrgkPnATRZA92-zShB4vS4glMmdk7njHJwn8EokaTJmZWWu2hqCYpZfQcpOIKPYbP1AJ83uoMEpv5Iy7QT9yCTu2oQRdN_fM4mdBlD8oeOQ3sYJsEf3ZgKmJvmk5IgC-6HtArozoBciNugPIdfuwmwSa4bfNtbp6b1WxjwqRJafnSVnfcjBW1oL5XSy5giU' },
    marcus: { name: 'Marcus Chen', avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrCHws0kTkqy8fREelvzk4Pg10QHJz0VPWj9xZjJtGGIYx2meTPGVHnnZ1dWvt54sqUKrF3j-iJDlHRtfTNOgwHtQvaGeh2eFq4Joy5IW4hCahmoPjTgpzGcxxqIQbXD1_LrGgfBGjkVatMhwY2lO7lhoNcUgbiXaZ3u741keLZzULpCP8ZXbK2df7DVDW9a4D5vM1mVywph28gTOtwhSD_MlXCKlsKxrY-_8yuSXii7IZsAAK4C' },
    sora: { name: 'Sora Takahashi', avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrBe0kJ4W9NWWXVsVI0Pkz6WBjCWfeBzXgA9K53UuaLf1wRF-KYDvD6c7T0Xjd7DrCgjnWiW1-eBNpEf6i0cgGzNHZovDtNDbJIkVwdr1_Bge7FI-_suubIGgt2C-LHOC9qYNSIhEO-wtXUoIGSYaCXIGSay-VK9Ji2l_B9_zCt64gRr26elLGQR4AfxoVV5V8e7lBqMUMHAQdFlv4RHzX0-D3N5KF792CtmbWkqJFXEeapv' },
    david: { name: 'David Miller', avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrCdbmVgN_q99h1YpQ7xNX40489vEWOeeco8iFUb3Qm8RULpaHy9irxZaMJG8VmWQpF48VWPETarIrhK-thJOhbsdN5ygwfYQovmogRlKujnRtNg2s60p5UDo_5yaxn3SgMLJmVhvSqqVWCq2TIZFy49ZG5s-HYbzveJL5VdfPiiiWrjUEyYDXIbSUY8p4hTIJxfp9j3oCci11kBoW04Hn7BwZa0d4PAvGOGHF-zVP4HwE-rS9s' }
  };

  const COLUMNS = [
    { id: 'todo', label: 'To Do', dotClass: 'bg-on-surface-muted' },
    { id: 'in_progress', label: 'In Progress', dotClass: 'bg-electric-violet' },
    { id: 'in_review', label: 'In Review', dotClass: 'bg-warm-amber' },
    { id: 'done', label: 'Done', dotClass: 'bg-success' }
  ];

  let tasks = [
    {
      id: 'CAD-118',
      title: 'Finalize onboarding empty states and command palette shortcuts',
      status: 'todo',
      category: 'Design',
      priority: 'High',
      dueDate: 'Nov 24',
      assignee: 'elena',
      attachments: 2,
      comments: [
        { author: 'sora', time: '2h ago', text: 'Confirmed keyboard shortcut mapping with engineering.' }
      ],
      description: 'Design high-contrast empty state illustrations and keyboard-first Cmd+K quick actions for first-time workspace onboarding.',
      subtasks: [
        { id: 's1', text: 'Audit zero-task column states', done: true },
        { id: 's2', text: 'Define Cmd+K fuzzy search ranking', done: true },
        { id: 's3', text: 'Export dark-mode vector assets', done: false },
        { id: 's4', text: 'Review copy with product marketing', done: false }
      ]
    },
    {
      id: 'CAD-119',
      title: 'Draft launch announcement email sequence for beta waitlist',
      status: 'todo',
      category: 'Marketing',
      priority: 'Medium',
      dueDate: 'Nov 26',
      assignee: 'sora',
      attachments: 1,
      comments: [],
      description: 'Write 3-part lifecycle sequence targeting early access signups with product walkthrough GIFs.',
      subtasks: [
        { id: 's1', text: 'Outline subject line variants', done: true },
        { id: 's2', text: 'Embed release changelog highlights', done: false }
      ]
    },
    {
      id: 'CAD-120',
      title: 'Prepare SOC2 compliance checklist for enterprise pilot',
      status: 'todo',
      category: 'Development',
      priority: 'Low',
      dueDate: 'Nov 29',
      assignee: 'david',
      attachments: 3,
      comments: [],
      description: 'Compile audit logs, SSO session policies, and encryption-at-rest documentation.',
      subtasks: [
        { id: 's1', text: 'Verify SAML metadata endpoint', done: false },
        { id: 's2', text: 'Archive Q3 access review', done: false }
      ]
    },
    {
      id: 'CAD-114',
      title: 'Implement optimistic drag-and-drop state sync with WebSockets',
      status: 'in_progress',
      category: 'Development',
      priority: 'High',
      dueDate: 'Today',
      assignee: 'marcus',
      attachments: 4,
      comments: [
        { author: 'elena', time: '45m ago', text: 'The 120ms card lift feels super snappy now.' }
      ],
      description: 'Ensure column transitions persist immediately with rollback handling if the mutation fails.',
      subtasks: [
        { id: 's1', text: 'Add fractional indexing for card order', done: true },
        { id: 's2', text: 'Broadcast board delta events', done: true },
        { id: 's3', text: 'Handle offline reconnect queue', done: true },
        { id: 's4', text: 'Write Playwright drag-drop spec', done: false },
        { id: 's5', text: 'Benchmark 500-card board FPS', done: false }
      ]
    },
    {
      id: 'CAD-115',
      title: 'Refine dark mode contrast ratios on priority badges and tooltips',
      status: 'in_progress',
      category: 'Design',
      priority: 'Medium',
      dueDate: 'Nov 25',
      assignee: 'elena',
      attachments: 2,
      comments: [],
      description: 'Verify every semantic pill meets WCAG AA 4.5:1 against #181B22 card surfaces.',
      subtasks: [
        { id: 's1', text: 'Check Amber tint foreground', done: true },
        { id: 's2', text: 'Update Figma token library', done: false }
      ]
    },
    {
      id: 'CAD-111',
      title: 'QA interactive task detail drawer keyboard navigation & focus trap',
      status: 'in_review',
      category: 'Development',
      priority: 'High',
      dueDate: 'Nov 23',
      assignee: 'david',
      attachments: 1,
      comments: [
        { author: 'marcus', time: '1d ago', text: 'Ready for final screen reader pass.' }
      ],
      description: 'Confirm Escape closes the drawer, Tab cycles inside, and focus returns to the originating card.',
      subtasks: [
        { id: 's1', text: 'Test VoiceOver aria-labelledby', done: true },
        { id: 's2', text: 'Verify Escape key handler', done: true },
        { id: 's3', text: 'Sign off on PR #482', done: false }
      ]
    },
    {
      id: 'CAD-108',
      title: 'Publish Product Hunt launch assets and interactive demo video',
      status: 'done',
      category: 'Marketing',
      priority: 'Medium',
      dueDate: 'Nov 20',
      assignee: 'sora',
      attachments: 5,
      comments: [],
      description: 'All gallery frames, maker comment draft, and 60-second product tour finalized.',
      subtasks: [
        { id: 's1', text: 'Record 1440p dark mode walkthrough', done: true },
        { id: 's2', text: 'Upload 5 gallery thumbnails', done: true }
      ]
    },
    {
      id: 'CAD-106',
      title: 'Migrate workspace typography tokens to Plus Jakarta Sans & Geist Mono',
      status: 'done',
      category: 'Design',
      priority: 'Low',
      dueDate: 'Nov 19',
      assignee: 'elena',
      attachments: 1,
      comments: [],
      description: 'Standardize tabular-nums across all counters, dates, and shortcut badges.',
      subtasks: [
        { id: 's1', text: 'Update tailwind.config.js', done: true },
        { id: 's2', text: 'Verify font weights in Chrome & Safari', done: true }
      ]
    }
  ];

  let activePriorityFilter = 'all';
  let sortByPriority = false;
  let activeTaskId = null;
  let draggedTaskId = null;

  const boardEl = document.getElementById('panel-kanban');
  const listRowsEl = document.getElementById('list-view-rows');
  const timelineRowsEl = document.getElementById('timeline-rows');

  function getCategoryClasses(cat) {
    if (cat === 'Design') return 'bg-violet-tint text-on-violet-tint';
    if (cat === 'Development') return 'bg-sky-tint text-on-sky-tint';
    if (cat === 'Marketing') return 'bg-amber-tint text-on-amber-tint';
    return 'bg-emerald-tint text-on-emerald-tint';
  }

  function getPriorityHtml(priority) {
    if (priority === 'High') {
      return `<span class="inline-flex items-center gap-1 text-warm-amber font-label text-label-sm" data-design-text-token="label-sm">
        <span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">flag</span>High
      </span>`;
    }
    if (priority === 'Medium') {
      return `<span class="inline-flex items-center gap-1 text-on-sky-tint font-label text-label-sm" data-design-text-token="label-sm">
        <span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">flag</span>Med
      </span>`;
    }
    return `<span class="inline-flex items-center gap-1 text-on-surface-muted font-label text-label-sm" data-design-text-token="label-sm">
      <span class="material-symbols-outlined text-[14px]" aria-hidden="true">flag</span>Low
    </span>`;
  }

  function getFilteredTasks() {
    let list = tasks.filter(t => activePriorityFilter === 'all' || t.priority === activePriorityFilter);
    if (sortByPriority) {
      const rank = { High: 0, Medium: 1, Low: 2 };
      list = [...list].sort((a, b) => rank[a.priority] - rank[b.priority]);
    }
    return list;
  }

  function renderKanban() {
    const filtered = getFilteredTasks();
    boardEl.innerHTML = '';

    COLUMNS.forEach(col => {
      const colTasks = filtered.filter(t => t.status === col.id);
      const colWrapper = document.createElement('div');
      colWrapper.className = 'kanban-column flex flex-col gap-3 rounded-lg bg-surface-container-low/50 p-3 border border-outline/60 min-h-[540px] transition-colors duration-state-change';
      colWrapper.dataset.status = col.id;

      colWrapper.addEventListener('dragover', e => {
        e.preventDefault();
        colWrapper.classList.add('border-electric-violet', 'bg-violet-tint/20');
      });
      colWrapper.addEventListener('dragleave', () => {
        colWrapper.classList.remove('border-electric-violet', 'bg-violet-tint/20');
      });
      colWrapper.addEventListener('drop', e => {
        e.preventDefault();
        colWrapper.classList.remove('border-electric-violet', 'bg-violet-tint/20');
        if (draggedTaskId) {
          const t = tasks.find(x => x.id === draggedTaskId);
          if (t && t.status !== col.id) {
            t.status = col.id;
            renderAll();
          }
          draggedTaskId = null;
        }
      });

      const header = document.createElement('div');
      header.className = 'flex items-center justify-between px-1 py-1';
      header.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full ${col.dotClass}"></span>
          <h2 class="font-title text-title-sm text-on-surface">${col.label}</h2>
          <span class="px-2 py-0.5 rounded-full bg-surface-container border border-outline font-mono text-mono-sm text-on-surface-muted tabular-nums">${colTasks.length}</span>
        </div>
        <button type="button" data-col-add="${col.id}" aria-label="Add task to ${col.label}" class="w-7 h-7 rounded flex items-center justify-center text-on-surface-muted hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
        </button>
      `;
      header.querySelector('[data-col-add]').addEventListener('click', () => openAddModal(col.id));
      colWrapper.appendChild(header);

      const stack = document.createElement('div');
      stack.className = 'flex flex-col gap-2.5 flex-1';

      if (colTasks.length === 0) {
        stack.innerHTML = `
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action"
            class="p-5 rounded bg-surface-container-low border border-dashed border-outline flex flex-col items-center text-center gap-2 my-2">
            <span class="material-symbols-outlined text-[22px] text-on-surface-muted" aria-hidden="true">inbox</span>
            <h3 class="font-title text-title-sm text-on-surface-subtle" data-design-text-token="title-sm">No tasks in ${col.label}</h3>
            <p class="font-body text-body-sm text-on-surface-muted" data-design-text-token="body-sm">Drag a card here or add a new task.</p>
            <button type="button" data-empty-add="${col.id}" class="mt-1 inline-flex items-center gap-1 px-3 py-1.5 rounded bg-surface-container border border-outline text-on-surface hover:border-outline-variant font-label text-label-md transition-colors duration-state-change">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>Add Task
            </button>
          </article>
        `;
        stack.querySelector('[data-empty-add]').addEventListener('click', () => openAddModal(col.id));
      } else {
        colTasks.forEach(task => {
          const doneCount = task.subtasks.filter(s => s.done).length;
          const totalCount = task.subtasks.length;
          const member = TEAM[task.assignee];
          const isToday = task.dueDate === 'Today';

          const card = document.createElement('div');
          card.setAttribute('role', 'button');
          card.setAttribute('tabindex', '0');
          card.setAttribute('draggable', 'true');
          card.dataset.componentId = 'card-interactive-2';
          card.dataset.componentType = 'card';
          card.dataset.componentVariant = 'interactive';
          card.className = 'p-4 rounded bg-surface-container border border-outline hover:bg-surface-container-high hover:border-outline-variant hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-violet transition-transform transition-colors duration-state-change ease-state-change cursor-pointer flex flex-col gap-3';

          card.innerHTML = `
            <header class="flex items-center justify-between gap-2">
              <span class="px-2 py-0.5 rounded-sm ${getCategoryClasses(task.category)} font-label text-label-sm" data-design-text-token="label-sm">${task.category}</span>
              ${getPriorityHtml(task.priority)}
            </header>
            <div>
              <h3 class="font-title text-title-sm text-on-surface-container line-clamp-2 text-pretty" data-design-text-token="title-sm">${task.title}</h3>
            </div>
            <footer class="flex items-center justify-between gap-2 pt-2.5 border-t border-outline">
              <div class="flex items-center gap-1.5 min-w-0 text-on-surface-muted font-mono text-mono-sm">
                <span class="inline-flex items-center gap-0.5 tabular-nums shrink-0" title="Subtasks" data-design-text-token="mono-sm">
                  <span class="material-symbols-outlined text-[14px]" aria-hidden="true">check_box</span>${doneCount}/${totalCount}
                </span>
                ${task.attachments > 0 ? `<span class="inline-flex items-center gap-0.5 tabular-nums shrink-0"><span class="material-symbols-outlined text-[14px]" aria-hidden="true">attach_file</span>${task.attachments}</span>` : ''}
                ${task.comments.length > 0 ? `<span class="inline-flex items-center gap-0.5 tabular-nums shrink-0"><span class="material-symbols-outlined text-[14px]" aria-hidden="true">chat_bubble_outline</span>${task.comments.length}</span>` : ''}
                <span class="px-1.5 py-0.5 rounded-xs ${isToday ? 'bg-amber-tint text-on-amber-tint' : 'bg-surface-container-low text-on-surface-muted'} tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${task.dueDate}</span>
              </div>
              <img src="${member.avatar}" alt="${member.name}" title="${member.name}" class="w-6 h-6 rounded-full object-cover border border-outline shrink-0">
            </footer>
          `;

          card.addEventListener('dragstart', () => {
            draggedTaskId = task.id;
            card.classList.add('opacity-50');
          });
          card.addEventListener('dragend', () => {
            card.classList.remove('opacity-50');
          });
          card.addEventListener('click', () => openDrawer(task.id));
          card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openDrawer(task.id);
            }
          });

          stack.appendChild(card);
        });
      }

      colWrapper.appendChild(stack);
      boardEl.appendChild(colWrapper);
    });
  }

  function renderListView() {
    const filtered = getFilteredTasks();
    listRowsEl.innerHTML = '';
    filtered.forEach(task => {
      const col = COLUMNS.find(c => c.id === task.status);
      const member = TEAM[task.assignee];
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'w-full grid grid-cols-12 gap-4 px-4 py-3 items-center hover:bg-surface-container-high transition-colors duration-state-change text-left';
      row.innerHTML = `
        <div class="col-span-5 flex items-center gap-3 min-w-0">
          <span class="font-mono text-mono-sm text-on-surface-muted shrink-0">${task.id}</span>
          <span class="font-title text-title-sm text-on-surface truncate">${task.title}</span>
        </div>
        <div class="col-span-2 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full ${col.dotClass}"></span>
          <span class="font-label text-label-md text-on-surface-subtle">${col.label}</span>
        </div>
        <div class="col-span-2">
          <span class="px-2 py-0.5 rounded-sm ${getCategoryClasses(task.category)} font-label text-label-sm">${task.category}</span>
        </div>
        <div class="col-span-1">${getPriorityHtml(task.priority)}</div>
        <div class="col-span-1 font-mono text-mono-sm text-on-surface-muted tabular-nums">${task.dueDate}</div>
        <div class="col-span-1 flex justify-end">
          <img src="${member.avatar}" alt="${member.name}" class="w-6 h-6 rounded-full object-cover border border-outline">
        </div>
      `;
      row.addEventListener('click', () => openDrawer(task.id));
      listRowsEl.appendChild(row);
    });
  }

  function renderTimelineView() {
    const filtered = getFilteredTasks();
    timelineRowsEl.innerHTML = '';
    filtered.forEach((task, idx) => {
      const member = TEAM[task.assignee];
      const offset = (idx * 9) % 45;
      const width = 28 + ((idx * 11) % 25);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'w-full grid grid-cols-12 gap-4 items-center p-2 rounded hover:bg-surface-container-high transition-colors duration-state-change text-left';
      row.innerHTML = `
        <div class="col-span-4 flex items-center gap-2.5 min-w-0">
          <img src="${member.avatar}" alt="${member.name}" class="w-6 h-6 rounded-full object-cover shrink-0">
          <span class="font-title text-title-sm text-on-surface truncate">${task.title}</span>
        </div>
        <div class="col-span-8 h-7 rounded bg-surface-container-low border border-outline relative overflow-hidden flex items-center">
          <div style="margin-left: ${offset}%; width: ${width}%;" class="h-5 rounded-sm bg-violet-tint border border-electric-violet/60 px-2 flex items-center justify-between">
            <span class="font-mono text-mono-sm text-on-violet-tint truncate">${task.id}</span>
            <span class="font-mono text-mono-sm text-on-violet-tint tabular-nums">${task.dueDate}</span>
          </div>
        </div>
      `;
      row.addEventListener('click', () => openDrawer(task.id));
      timelineRowsEl.appendChild(row);
    });
  }

  function renderAll() {
    renderKanban();
    renderListView();
    renderTimelineView();
  }

  // Drawer logic
  const drawer = document.getElementById('task-drawer');
  const backdrop = document.getElementById('drawer-backdrop');

  function openDrawer(taskId) {
    activeTaskId = taskId;
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    document.getElementById('drawer-task-id').textContent = task.id;
    const catEl = document.getElementById('drawer-task-category');
    catEl.textContent = task.category;
    catEl.className = `px-2 py-0.5 rounded-sm font-label text-label-sm ${getCategoryClasses(task.category)}`;

    document.getElementById('drawer-task-title').value = task.title;
    document.getElementById('drawer-status-select').value = task.status;
    document.getElementById('drawer-priority-select').value = task.priority;
    document.getElementById('drawer-assignee-select').value = task.assignee;
    document.getElementById('drawer-due-input').value = task.dueDate;
    document.getElementById('drawer-description').value = task.description;

    renderDrawerSubtasks(task);
    renderDrawerComments(task);

    backdrop.classList.remove('hidden');
    drawer.classList.remove('hidden');
  }

  function closeDrawer() {
    drawer.classList.add('hidden');
    backdrop.classList.add('hidden');
    activeTaskId = null;
  }

  function renderDrawerSubtasks(task) {
    const done = task.subtasks.filter(s => s.done).length;
    const total = task.subtasks.length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    document.getElementById('drawer-subtask-counter').textContent = `${done}/${total}`;
    document.getElementById('drawer-subtask-bar').style.width = `${pct}%`;

    const list = document.getElementById('drawer-subtasks-list');
    list.innerHTML = '';
    task.subtasks.forEach(sub => {
      const item = document.createElement('label');
      item.className = 'flex items-center gap-2.5 p-2 rounded bg-surface-container-low border border-outline hover:border-outline-variant cursor-pointer';
      item.innerHTML = `
        <input type="checkbox" ${sub.done ? 'checked' : ''} class="rounded-xs bg-surface-container border-outline-variant text-electric-violet focus:ring-electric-violet" />
        <span class="font-body text-body-sm ${sub.done ? 'line-through text-on-surface-muted' : 'text-on-surface'}">${sub.text}</span>
      `;
      item.querySelector('input').addEventListener('change', e => {
        sub.done = e.target.checked;
        renderDrawerSubtasks(task);
        renderAll();
      });
      list.appendChild(item);
    });
  }

  function renderDrawerComments(task) {
    const list = document.getElementById('drawer-comments-list');
    list.innerHTML = '';
    if (task.comments.length === 0) {
      list.innerHTML = `<p class="font-body text-body-sm text-on-surface-muted">No comments yet. Start the discussion below.</p>`;
      return;
    }
    task.comments.forEach(c => {
      const author = TEAM[c.author] || TEAM.elena;
      const div = document.createElement('div');
      div.className = 'flex items-start gap-2.5';
      div.innerHTML = `
        <img src="${author.avatar}" alt="${author.name}" class="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5">
        <div class="flex-1 p-2.5 rounded bg-surface-container-low border border-outline">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-label text-label-md text-on-surface">${author.name}</span>
            <span class="font-mono text-mono-sm text-on-surface-muted">${c.time}</span>
          </div>
          <p class="font-body text-body-sm text-on-surface-subtle">${c.text}</p>
        </div>
      `;
      list.appendChild(div);
    });
  }

  document.getElementById('drawer-close-btn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.getElementById('drawer-task-title').addEventListener('input', e => {
    const t = tasks.find(x => x.id === activeTaskId);
    if (t) { t.title = e.target.value; renderAll(); }
  });
  document.getElementById('drawer-status-select').addEventListener('change', e => {
    const t = tasks.find(x => x.id === activeTaskId);
    if (t) { t.status = e.target.value; renderAll(); }
  });
  document.getElementById('drawer-priority-select').addEventListener('change', e => {
    const t = tasks.find(x => x.id === activeTaskId);
    if (t) { t.priority = e.target.value; renderAll(); }
  });
  document.getElementById('drawer-assignee-select').addEventListener('change', e => {
    const t = tasks.find(x => x.id === activeTaskId);
    if (t) { t.assignee = e.target.value; renderAll(); }
  });
  document.getElementById('drawer-due-input').addEventListener('input', e => {
    const t = tasks.find(x => x.id === activeTaskId);
    if (t) { t.dueDate = e.target.value; renderAll(); }
  });
  document.getElementById('drawer-description').addEventListener('input', e => {
    const t = tasks.find(x => x.id === activeTaskId);
    if (t) { t.description = e.target.value; }
  });
  document.getElementById('drawer-delete-btn').addEventListener('click', () => {
    if (!activeTaskId) return;
    tasks = tasks.filter(x => x.id !== activeTaskId);
    closeDrawer();
    renderAll();
  });
  document.getElementById('drawer-comment-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('drawer-comment-input');
    const text = input.value.trim();
    const t = tasks.find(x => x.id === activeTaskId);
    if (t && text) {
      t.comments.push({ author: 'elena', time: 'Just now', text });
      input.value = '';
      renderDrawerComments(t);
      renderAll();
    }
  });

  // Sidebar Collapse Toggle
  const sidebar = document.getElementById('app-sidebar');
  document.getElementById('sidebar-toggle').addEventListener('click', () => {
    const collapsed = sidebar.classList.contains('w-[68px]');
    if (collapsed) {
      sidebar.classList.remove('w-[68px]');
      sidebar.classList.add('w-[240px]');
      sidebar.querySelectorAll('.sidebar-label').forEach(el => el.classList.remove('hidden'));
    } else {
      sidebar.classList.remove('w-[240px]');
      sidebar.classList.add('w-[68px]');
      sidebar.querySelectorAll('.sidebar-label').forEach(el => el.classList.add('hidden'));
    }
  });

  // View Switcher Tabs
  const tabs = document.querySelectorAll('.view-tab');
  const panels = ['panel-kanban', 'panel-list', 'panel-timeline'];
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
        t.className = 'view-tab inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change';
        t.querySelector('.material-symbols-outlined').classList.remove('text-electric-violet');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
      tab.className = 'view-tab inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-surface-container-high text-on-surface border border-outline-variant transition-colors duration-state-change';
      tab.querySelector('.material-symbols-outlined').classList.add('text-electric-violet');

      const target = tab.getAttribute('aria-controls');
      panels.forEach(pid => {
        document.getElementById(pid).classList.toggle('hidden', pid !== target);
      });
    });
  });

  // Filter & Sort
  const filterBtn = document.getElementById('filter-btn');
  const filterMenu = document.getElementById('filter-menu');
  filterBtn.addEventListener('click', () => filterMenu.classList.toggle('hidden'));
  document.querySelectorAll('.filter-option').forEach(btn => {
    btn.addEventListener('click', () => {
      activePriorityFilter = btn.dataset.filter;
      document.getElementById('filter-label').textContent = activePriorityFilter === 'all' ? 'Filter' : activePriorityFilter;
      filterMenu.classList.add('hidden');
      renderAll();
    });
  });
  document.getElementById('sort-btn').addEventListener('click', () => {
    sortByPriority = !sortByPriority;
    document.getElementById('sort-label').textContent = sortByPriority ? 'Priority' : 'Sort';
    renderAll();
  });

  // Add Task Modal
  const addModal = document.getElementById('add-task-modal');
  function openAddModal(defaultStatus) {
    document.getElementById('new-task-status').value = defaultStatus || 'todo';
    document.getElementById('new-task-title').value = '';
    addModal.classList.remove('hidden');
    document.getElementById('new-task-title').focus();
  }
  document.getElementById('header-add-task-btn').addEventListener('click', () => openAddModal('todo'));
  document.getElementById('add-modal-close').addEventListener('click', () => addModal.classList.add('hidden'));
  document.getElementById('add-modal-cancel').addEventListener('click', () => addModal.classList.add('hidden'));
  document.getElementById('add-task-form').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('new-task-title').value.trim();
    if (!title) return;
    const newId = 'CAD-' + (121 + tasks.length);
    tasks.unshift({
      id: newId,
      title,
      status: document.getElementById('new-task-status').value,
      category: document.getElementById('new-task-category').value,
      priority: document.getElementById('new-task-priority').value,
      dueDate: 'Nov 28',
      assignee: 'elena',
      attachments: 0,
      comments: [],
      description: 'Added from Product Launch workspace.',
      subtasks: [{ id: 's1', text: 'Define acceptance criteria', done: false }]
    });
    addModal.classList.add('hidden');
    renderAll();
  });

  // Cmd+K Command Palette
  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-search-input');
  const cmdResults = document.getElementById('cmd-results');

  function renderCmdResults(query) {
    const q = (query || '').toLowerCase();
    const matches = tasks.filter(t => t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q));
    cmdResults.innerHTML = '';
    matches.slice(0, 6).forEach(t => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full flex items-center justify-between px-3 py-2 rounded-sm hover:bg-surface-container-high text-left transition-colors duration-state-change';
      btn.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="font-mono text-mono-sm text-on-surface-muted">${t.id}</span>
          <span class="font-title text-title-sm text-on-surface truncate">${t.title}</span>
        </div>
        <span class="px-2 py-0.5 rounded-sm ${getCategoryClasses(t.category)} font-label text-label-sm shrink-0">${t.category}</span>
      `;
      btn.addEventListener('click', () => {
        cmdModal.classList.add('hidden');
        openDrawer(t.id);
      });
      cmdResults.appendChild(btn);
    });
  }

  document.getElementById('cmd-k-trigger').addEventListener('click', () => {
    cmdModal.classList.remove('hidden');
    cmdInput.value = '';
    renderCmdResults('');
    cmdInput.focus();
  });
  document.getElementById('cmd-close-btn').addEventListener('click', () => cmdModal.classList.add('hidden'));
  cmdInput.addEventListener('input', e => renderCmdResults(e.target.value));

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdModal.classList.remove('hidden');
      cmdInput.value = '';
      renderCmdResults('');
      cmdInput.focus();
    } else if (e.key === 'Escape') {
      cmdModal.classList.add('hidden');
      addModal.classList.add('hidden');
      closeDrawer();
    }
  });

  renderAll();
});