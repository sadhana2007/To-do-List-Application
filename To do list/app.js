// ZenithTask - Application Controller Logic

// --- Constants & State Initialization ---
const LOCAL_STORAGE_KEY = 'zenith_tasks_store';
const THEME_STORAGE_KEY = 'zenith_theme';

// Default categories with their emojis and identifier slugs
const CATEGORIES = [
    { name: 'Work', emoji: '💼', colorVar: '--cat-work' },
    { name: 'Personal', emoji: '🏠', colorVar: '--cat-personal' },
    { name: 'Shopping', emoji: '🛒', colorVar: '--cat-shopping' },
    { name: 'Health', emoji: '🌱', colorVar: '--cat-health' },
    { name: 'Finance', emoji: '💳', colorVar: '--cat-finance' },
    { name: 'Ideas', emoji: '💡', colorVar: '--cat-ideas' }
];

let state = {
    tasks: [],
    filter: 'all', // 'all', 'pending', 'completed', or 'cat-[CategoryName]'
    searchQuery: '',
    sortBy: 'createdAt-desc', // 'createdAt-desc', 'createdAt-asc', 'dueDate-asc', 'priority-desc'
    currentEditingId: null
};

// --- DOM Elements ---
const taskGridContainer = document.getElementById('task-grid-container');
const emptyStateScreen = document.getElementById('empty-state-screen');
const progressPercentage = document.getElementById('progress-percentage');
const progressBarFill = document.getElementById('progress-bar-fill');
const statCompleted = document.getElementById('stat-completed');
const statPending = document.getElementById('stat-pending');

// Navigation Filters
const navLinks = document.querySelectorAll('.nav-link');
const mobileFilterBtns = document.querySelectorAll('.mobile-filter-btn');
const categoryFiltersContainer = document.getElementById('category-filters-container');

// Badges
const badgeAll = document.getElementById('badge-all');
const badgePending = document.getElementById('badge-pending');
const badgeCompleted = document.getElementById('badge-completed');

// Actions and Inputs
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const btnAddTask = document.getElementById('btn-add-task');
const btnEmptyStateCreate = document.getElementById('btn-empty-state-create');
const themeToggle = document.getElementById('theme-toggle');

// Modal Elements
const taskModal = document.getElementById('task-modal');
const modalTitleText = document.getElementById('modal-title-text');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const taskForm = document.getElementById('task-form');
const taskIdInput = document.getElementById('task-id');
const taskTitleInput = document.getElementById('task-title');
const taskDescInput = document.getElementById('task-desc');
const taskCategorySelect = document.getElementById('task-category');
const taskPrioritySelect = document.getElementById('task-priority');
const taskDueDateInput = document.getElementById('task-due-date');
const modalSubmitBtn = document.getElementById('modal-submit-btn');

// Form Validation Elements
const validationTitle = document.getElementById('validation-title');
const validationDueDate = document.getElementById('validation-due-date');

// --- Initialization Event Listeners ---
window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadTasks();
    setupEventListeners();
    renderApp();
    
    // Set default date in modal to today
    const today = new Date().toISOString().split('T')[0];
    taskDueDateInput.value = today;
});

// --- Theme Management ---
function initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    // Refresh lucide icons to make sure toggle state updates properly
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    
    // Re-trigger icon updates
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// --- Task Data Operations ---
function loadTasks() {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
        try {
            state.tasks = JSON.parse(stored);
        } catch (e) {
            console.error("Failed to parse stored tasks:", e);
            state.tasks = [];
        }
    } else {
        // Initial Mock Tasks for Internship Demonstration
        state.tasks = [
            {
                id: 'mock-1',
                title: 'Design Dashboard Layout',
                description: 'Draft initial wireframes for the user dashboard and align on color theme variables.',
                category: 'Work',
                priority: 'high',
                dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
                completed: false,
                createdAt: Date.now() - 3600000
            },
            {
                id: 'mock-2',
                title: 'Groceries and Shopping list',
                description: 'Pick up milk, organic apples, chicken breast, and whole wheat sourdough bread.',
                category: 'Shopping',
                priority: 'low',
                dueDate: new Date().toISOString().split('T')[0], // today
                completed: false,
                createdAt: Date.now() - 7200000
            },
            {
                id: 'mock-3',
                title: 'Morning Yoga Session',
                description: 'Complete 20 minutes of Vinyasa flow focusing on core strength and flexibility.',
                category: 'Health',
                priority: 'medium',
                dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // yesterday (overdue)
                completed: false,
                createdAt: Date.now() - 86400000
            },
            {
                id: 'mock-4',
                title: 'Review Project Guidelines',
                description: 'Double check all the requirements given by the university evaluator for final submission.',
                category: 'Work',
                priority: 'high',
                dueDate: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
                completed: true,
                createdAt: Date.now() - 86400000 * 2
            }
        ];
        saveTasksToStorage();
    }
}

function saveTasksToStorage() {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.tasks));
}

// --- Synthesized Chime Sound Effect ---
function playChimeSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.16); // G5
        osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.24); // C6
        
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);
        
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.6);
    } catch (err) {
        // Suppress errors (browsers require user interaction first)
    }
}

// --- App Event Handlers ---
function setupEventListeners() {
    // Theme Toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Search input
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        renderApp();
    });

    // Sort Dropdown
    sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderApp();
    });

    // Navigation Filters (Status)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Sync mobile filters row
            const filterVal = link.getAttribute('data-filter');
            syncMobileActiveFilter(filterVal);
            
            state.filter = filterVal;
            renderApp();
        });
    });

    // Mobile Filters Bar Click
    mobileFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mobileFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Sync Desktop Sidebar Navigation
            const filterVal = btn.getAttribute('data-filter');
            syncDesktopActiveFilter(filterVal);
            
            state.filter = filterVal;
            renderApp();
        });
    });

    // Modal Operations
    btnAddTask.addEventListener('click', () => openTaskModal());
    btnEmptyStateCreate.addEventListener('click', () => openTaskModal());
    modalClose.addEventListener('click', closeTaskModal);
    modalCancel.addEventListener('click', closeTaskModal);
    
    // Outside click close modal
    taskModal.addEventListener('click', (e) => {
        if (e.target === taskModal) {
            closeTaskModal();
        }
    });

    // Task Form submit
    taskForm.addEventListener('submit', handleFormSubmit);

    // Clear validation styling on change/input
    taskTitleInput.addEventListener('input', () => {
        taskTitleInput.classList.remove('invalid');
    });
    taskDueDateInput.addEventListener('input', () => {
        taskDueDateInput.classList.remove('invalid');
    });
}

function syncMobileActiveFilter(filterVal) {
    mobileFilterBtns.forEach(btn => {
        if (btn.getAttribute('data-filter') === filterVal) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function syncDesktopActiveFilter(filterVal) {
    navLinks.forEach(link => {
        if (link.getAttribute('data-filter') === filterVal) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// --- Render Operations ---
function renderApp() {
    // 1. Render stats counts
    updateStatsAndBadges();

    // 2. Render Sidebar Category Filters
    renderCategoryFilters();

    // 3. Filter & Sort Tasks
    let filteredTasks = filterTasks(state.tasks);
    filteredTasks = sortTasks(filteredTasks);

    // 4. Render Task Cards Grid
    renderTaskCards(filteredTasks);
}

function updateStatsAndBadges() {
    const totalCount = state.tasks.length;
    const completedCount = state.tasks.filter(t => t.completed).length;
    const pendingCount = totalCount - completedCount;

    // Badges counters
    badgeAll.textContent = totalCount;
    badgePending.textContent = pendingCount;
    badgeCompleted.textContent = completedCount;

    // Header overview card stats
    statCompleted.textContent = completedCount;
    statPending.textContent = pendingCount;

    // Math percentage calculation
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    progressPercentage.textContent = `${percentage}%`;
    progressBarFill.style.width = `${percentage}%`;
}

function renderCategoryFilters() {
    categoryFiltersContainer.innerHTML = '';
    
    CATEGORIES.forEach(cat => {
        const catSlug = `cat-${cat.name}`;
        const catTasksCount = state.tasks.filter(t => t.category === cat.name).length;
        
        const a = document.createElement('a');
        a.className = `category-link ${state.filter === catSlug ? 'active' : ''}`;
        a.dataset.category = catSlug;
        
        const dotColor = getComputedStyle(document.documentElement).getPropertyValue(cat.colorVar).trim();
        
        a.innerHTML = `
            <span class="category-dot" style="background-color: ${dotColor || '#cbd5e1'}"></span>
            <span>${cat.name}</span>
            <span class="cat-badge">${catTasksCount}</span>
        `;
        
        a.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active states on other controls
            navLinks.forEach(l => l.classList.remove('active'));
            mobileFilterBtns.forEach(b => b.classList.remove('active'));
            
            // Highlight this item
            document.querySelectorAll('.category-link').forEach(link => link.classList.remove('active'));
            a.classList.add('active');
            
            state.filter = catSlug;
            renderApp();
        });

        categoryFiltersContainer.appendChild(a);
    });
}

function filterTasks(tasks) {
    return tasks.filter(task => {
        // Status & Category Filter
        if (state.filter === 'pending' && task.completed) return false;
        if (state.filter === 'completed' && !task.completed) return false;
        if (state.filter.startsWith('cat-')) {
            const categoryName = state.filter.substring(4);
            if (task.category !== categoryName) return false;
        }

        // Search Filter
        if (state.searchQuery) {
            const titleMatch = task.title.toLowerCase().includes(state.searchQuery);
            const descMatch = task.description.toLowerCase().includes(state.searchQuery);
            if (!titleMatch && !descMatch) return false;
        }

        return true;
    });
}

function sortTasks(tasks) {
    const list = [...tasks];
    
    return list.sort((a, b) => {
        if (state.sortBy === 'createdAt-desc') {
            return b.createdAt - a.createdAt;
        }
        if (state.sortBy === 'createdAt-asc') {
            return a.createdAt - b.createdAt;
        }
        if (state.sortBy === 'dueDate-asc') {
            return new Date(a.dueDate) - new Date(b.dueDate);
        }
        if (state.sortBy === 'priority-desc') {
            const priorityWeight = { high: 3, medium: 2, low: 1 };
            return priorityWeight[b.priority] - priorityWeight[a.priority];
        }
        return 0;
    });
}

function renderTaskCards(tasks) {
    taskGridContainer.innerHTML = '';

    if (tasks.length === 0) {
        taskGridContainer.style.display = 'none';
        emptyStateScreen.style.display = 'flex';
        return;
    }

    taskGridContainer.style.display = 'grid';
    emptyStateScreen.style.display = 'none';

    tasks.forEach(task => {
        const card = createTaskCardElement(task);
        taskGridContainer.appendChild(card);
    });

    // Call lucide trigger to render icons inside cards
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function createTaskCardElement(task) {
    const card = document.createElement('div');
    card.className = `task-card ${task.completed ? 'completed' : ''}`;
    card.dataset.id = task.id;

    // Date formatting helper
    const formattedDate = formatDateString(task.dueDate);
    const dateClass = getDateBadgeClass(task.dueDate, task.completed);

    // Get color theme variables for the category dot/badge
    const catData = CATEGORIES.find(c => c.name === task.category) || { colorVar: '--cat-default' };
    const catColor = getComputedStyle(document.documentElement).getPropertyValue(catData.colorVar).trim();

    card.innerHTML = `
        <div class="card-header-row">
            <div class="card-badges">
                <span class="badge-category" style="background-color: ${catColor || '#64748b'}">
                    ${task.category}
                </span>
                <span class="badge-priority priority-${task.priority}">
                    ${task.priority}
                </span>
            </div>
            <div class="card-actions">
                <button class="action-btn edit-btn" aria-label="Edit Task">
                    <i data-lucide="edit-3"></i>
                </button>
                <button class="action-btn delete-btn" aria-label="Delete Task">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        </div>
        <div class="card-body">
            <label class="custom-checkbox">
                <input type="checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark task complete">
                <div class="checkbox-visual">
                    <i data-lucide="check"></i>
                </div>
            </label>
            <div class="card-content">
                <h4 class="task-title">${escapeHTML(task.title)}</h4>
                <p class="task-desc">${escapeHTML(task.description)}</p>
            </div>
        </div>
        <div class="card-footer">
            <div class="date-container ${dateClass}">
                <i data-lucide="calendar"></i>
                <span>${formattedDate}</span>
            </div>
        </div>
    `;

    // Event listeners inside the card elements
    const checkbox = card.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => toggleTaskComplete(task.id, card));

    const editBtn = card.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => openTaskModal(task.id));

    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => deleteTaskWithAnimation(task.id, card));

    return card;
}

// --- Date Formatting and Logic helpers ---
function formatDateString(dateStr) {
    if (!dateStr) return 'No due date';
    
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    
    // Parse ISO date locally (prevent timezone shifting problems)
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    
    const date = new Date(year, month, day);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    
    if (date.getTime() === today.getTime()) {
        return 'Today';
    } else if (date.getTime() === tomorrow.getTime()) {
        return 'Tomorrow';
    } else if (date.getTime() === yesterday.getTime()) {
        return 'Yesterday';
    }
    
    // Otherwise standard formatted date: July 15, 2026
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getDateBadgeClass(dateStr, isCompleted) {
    if (!dateStr || isCompleted) return '';
    
    const parts = dateStr.split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const dueDate = new Date(year, month, day);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (dueDate < today) {
        return 'date-overdue';
    } else if (dueDate.getTime() === today.getTime()) {
        return 'date-today';
    }
    
    return '';
}

// --- Task Actions Operations ---
function toggleTaskComplete(id, cardElement) {
    const taskIndex = state.tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) return;

    const isNowCompleted = !state.tasks[taskIndex].completed;
    state.tasks[taskIndex].completed = isNowCompleted;
    
    saveTasksToStorage();

    if (isNowCompleted) {
        cardElement.classList.add('completed');
        // Play sweet Synthesized Chime sound
        playChimeSound();
    } else {
        cardElement.classList.remove('completed');
    }

    // Refresh UI stats
    setTimeout(() => {
        renderApp();
    }, 300);
}

function deleteTaskWithAnimation(id, cardElement) {
    // Elegant fade out scale exit animation
    cardElement.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 1, 1)';
    cardElement.style.transform = 'scale(0.9) translateY(10px)';
    cardElement.style.opacity = '0';
    
    setTimeout(() => {
        state.tasks = state.tasks.filter(t => t.id !== id);
        saveTasksToStorage();
        renderApp();
    }, 280);
}

// --- Modal and Form Handlers ---
function openTaskModal(editingId = null) {
    state.currentEditingId = editingId;
    
    // Reset form and validation errors
    taskForm.reset();
    taskTitleInput.classList.remove('invalid');
    taskDueDateInput.classList.remove('invalid');
    
    if (editingId) {
        // Edit Task mode
        const task = state.tasks.find(t => t.id === editingId);
        if (!task) return;

        modalTitleText.textContent = 'Edit Task';
        taskIdInput.value = task.id;
        taskTitleInput.value = task.title;
        taskDescInput.value = task.description;
        taskCategorySelect.value = task.category;
        taskPrioritySelect.value = task.priority;
        taskDueDateInput.value = task.dueDate;
        modalSubmitBtn.textContent = 'Update Task';
    } else {
        // Create Task Mode
        modalTitleText.textContent = 'Create New Task';
        taskIdInput.value = '';
        modalSubmitBtn.textContent = 'Save Task';
        
        // Defaults
        taskCategorySelect.value = 'Work';
        taskPrioritySelect.value = 'low';
        
        // Set date to today
        const today = new Date().toISOString().split('T')[0];
        taskDueDateInput.value = today;
    }
    
    taskModal.classList.add('open');
    taskTitleInput.focus();
}

function closeTaskModal() {
    taskModal.classList.remove('open');
    state.currentEditingId = null;
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const titleVal = taskTitleInput.value.trim();
    const descVal = taskDescInput.value.trim();
    const categoryVal = taskCategorySelect.value;
    const priorityVal = taskPrioritySelect.value;
    const dueDateVal = taskDueDateInput.value;
    
    // Input validation
    let isFormValid = true;
    
    if (!titleVal) {
        taskTitleInput.classList.add('invalid');
        isFormValid = false;
    } else {
        taskTitleInput.classList.remove('invalid');
    }
    
    if (!dueDateVal) {
        taskDueDateInput.classList.add('invalid');
        isFormValid = false;
    } else {
        taskDueDateInput.classList.remove('invalid');
    }
    
    if (!isFormValid) {
        return;
    }
    
    if (state.currentEditingId) {
        // Edit Task
        const taskIndex = state.tasks.findIndex(t => t.id === state.currentEditingId);
        if (taskIndex !== -1) {
            state.tasks[taskIndex] = {
                ...state.tasks[taskIndex],
                title: titleVal,
                description: descVal,
                category: categoryVal,
                priority: priorityVal,
                dueDate: dueDateVal
            };
        }
    } else {
        // Create New Task
        const newTask = {
            id: 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            title: titleVal,
            description: descVal,
            category: categoryVal,
            priority: priorityVal,
            dueDate: dueDateVal,
            completed: false,
            createdAt: Date.now()
        };
        state.tasks.unshift(newTask);
    }
    
    saveTasksToStorage();
    closeTaskModal();
    renderApp();
}

// --- Escape HTML to prevent XSS ---
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
