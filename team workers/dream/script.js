// Task Manager Module
const TaskManager = (() => {
    const STORAGE_KEY = 'trainingTasks';

    // Load tasks from localStorage using arrow function
    const loadTasks = () => {
        try {
            const tasksJSON = localStorage.getItem(STORAGE_KEY);
            return tasksJSON ? JSON.parse(tasksJSON) : [];
        } catch (error) {
            console.error('Error loading tasks:', error);
            return [];
        }
    };

    // Save tasks to localStorage using arrow function and JSON methods
    const saveTasks = (tasks) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
        }
    };

    // Add new task using spread operator
    const addTask = (title, dueDate, priority) => {
        const tasks = loadTasks();
        const newTask = {
            id: Date.now(),
            title,
            dueDate,
            priority,
            completed: false,
            createdAt: new Date().toISOString()
        };
        const updatedTasks = [...tasks, newTask]; // Using spread operator
        saveTasks(updatedTasks);
        return newTask;
    };

    // Delete task using spread operator and filter
    const deleteTask = (id) => {
        const tasks = loadTasks();
        const updatedTasks = [...tasks].filter(task => task.id !== id); // Using spread operator
        saveTasks(updatedTasks);
    };

    // Toggle task completion
    const toggleTask = (id) => {
        const tasks = loadTasks();
        const updatedTasks = tasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks(updatedTasks);
    };

    // Check if task is overdue
    const isOverdue = (task) => {
        if (task.completed) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dueDate = new Date(task.dueDate);
        return dueDate < today;
    };

    // Filter tasks
    const filterTasks = (tasks, filter) => {
        switch (filter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            case 'overdue':
                return tasks.filter(task => isOverdue(task));
            case 'high':
                return tasks.filter(task => task.priority === 'high' && !task.completed);
            default:
                return tasks;
        }
    };

    return {
        loadTasks,
        saveTasks,
        addTask,
        deleteTask,
        toggleTask,
        isOverdue,
        filterTasks
    };
})();

// UI Manager Module
const UIManager = (() => {
    let currentFilter = 'all';

    // Render tasks using arrow function
    const renderTasks = () => {
        const tasksContainer = document.getElementById('tasksContainer');
        const tasks = TaskManager.loadTasks();
        const filteredTasks = TaskManager.filterTasks(tasks, currentFilter);

        if (filteredTasks.length === 0) {
            tasksContainer.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 11l3 3L22 4"></path>
                        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                    </svg>
                    <h3>No tasks found</h3>
                    <p>${currentFilter === 'all' ? 'Add your first task to get started!' : `No ${currentFilter} tasks`}</p>
                </div>
            `;
            return;
        }

        tasksContainer.innerHTML = filteredTasks.map(task => {
            const isOverdue = TaskManager.isOverdue(task);
            return `
                <div class="task-card ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${task.completed ? 'checked' : ''}
                        data-id="${task.id}"
                    />
                    <div class="task-details">
                        <div class="task-title ${task.completed ? 'completed' : ''}">${task.title}</div>
                        <div class="task-meta">
                            <span>📅 ${new Date(task.dueDate).toLocaleDateString()}</span>
                            ${isOverdue ? '<span style="color: #dc3545;">⚠️ Overdue</span>' : ''}
                        </div>
                    </div>
                    <span class="priority-badge priority-${task.priority}">
                        ${task.priority.toUpperCase()}
                    </span>
                    <button class="btn-delete" data-id="${task.id}">Delete</button>
                </div>
            `;
        }).join('');

        attachEventListeners();
    };

    // Update statistics
    const updateStats = () => {
        const tasks = TaskManager.loadTasks();
        const activeTasks = tasks.filter(t => !t.completed);
        const completedTasks = tasks.filter(t => t.completed);
        const overdueTasks = tasks.filter(t => TaskManager.isOverdue(t));

        document.getElementById('totalTasks').textContent = tasks.length;
        document.getElementById('activeTasks').textContent = activeTasks.length;
        document.getElementById('completedTasks').textContent = completedTasks.length;
        document.getElementById('overdueTasks').textContent = overdueTasks.length;
    };

    // Attach event listeners using arrow functions
    const attachEventListeners = () => {
        // Toggle task completion
        document.querySelectorAll('.task-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                TaskManager.toggleTask(Number(e.target.dataset.id));
                renderTasks();
                updateStats();
            });
        });

        // Delete task
        document.querySelectorAll('.btn-delete').forEach(button => {
            button.addEventListener('click', (e) => {
                TaskManager.deleteTask(Number(e.target.dataset.id));
                renderTasks();
                updateStats();
            });
        });
    };

    // Set filter
    const setFilter = (filter) => {
        currentFilter = filter;
        renderTasks();
    };

    return {
        renderTasks,
        updateStats,
        setFilter
    };
})();

// Initialize app using arrow functions for event handlers
const initApp = () => {
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('taskDate').value = today;

    // Add task event handler using arrow function
    document.getElementById('addTaskBtn').addEventListener('click', () => {
        const titleInput = document.getElementById('taskInput');
        const dateInput = document.getElementById('taskDate');
        const priorityInput = document.getElementById('taskPriority');

        const title = titleInput.value.trim();
        const dueDate = dateInput.value;
        const priority = priorityInput.value;

        if (!title) {
            alert('Please enter a task title');
            return;
        }

        if (!dueDate) {
            alert('Please select a due date');
            return;
        }

        TaskManager.addTask(title, dueDate, priority);
        titleInput.value = '';
        dateInput.value = today;
        priorityInput.value = 'medium';

        UIManager.renderTasks();
        UIManager.updateStats();
    });

    // Enter key to add task
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('addTaskBtn').click();
        }
    });

    // Filter buttons using arrow functions
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            UIManager.setFilter(e.target.dataset.filter);
        });
    });

    // Initial render
    UIManager.renderTasks();
    UIManager.updateStats();
};

// Start the app
initApp();