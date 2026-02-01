let selectedPersonType = 'morning';
let tasks = [];
let streak = 0;

function selectPersonType(type) {
    selectedPersonType = type;
    document.querySelectorAll('.person-type').forEach(el => el.classList.remove('active'));
    document.querySelector(`.person-type.${type}`).classList.add('active');
}

function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('prioritySelect').value;
    const category = document.getElementById('categorySelect').value;
    
    if (!input.value.trim()) return;

    const task = {
        id: Date.now(),
        text: input.value,
        priority: priority,
        category: category,
        timeOfDay: selectedPersonType,
        completed: false
    };

    tasks.push(task);
    input.value = '';
    renderTasks();
    updateStats();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
        
        if (task.completed) {
            const completedCount = tasks.filter(t => t.completed).length;
            if (completedCount % 5 === 0) {
                streak++;
                document.getElementById('dailyStreak').textContent = streak;
            }
        }
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    updateStats();
}

function renderTasks() {
    ['morning', 'afternoon', 'evening'].forEach(timeOfDay => {
        const container = document.getElementById(`${timeOfDay}Tasks`);
        const timeTasks = tasks.filter(t => t.timeOfDay === timeOfDay);
        
        container.innerHTML = timeTasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <div class="task-content">
                    <div class="task-text">${task.text}</div>
                    <div class="task-meta">
                        <span class="priority-badge ${task.priority}">${task.priority}</span>
                        ${task.category ? `<span class="category-badge">${task.category}</span>` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn" onclick="toggleTask(${task.id})" title="Complete">
                        ${task.completed ? '↩️' : '✅'}
                    </button>
                    <button class="task-btn" onclick="deleteTask(${task.id})" title="Delete">🗑️</button>
                </div>
            </div>
        `).join('');
    });
}

function updateStats() {
    document.getElementById('totalTasks').textContent = tasks.length;
    document.getElementById('completedTasks').textContent = tasks.filter(t => t.completed).length;
}

// Allow Enter key to add task
document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initialize with morning person selected
selectPersonType('morning');
