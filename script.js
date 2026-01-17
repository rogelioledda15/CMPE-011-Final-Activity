let todos = [];
let currentFilter = 'all';
let editingId = null;

const todoInput = document.getElementById('todoInput');
const descriptionInput = document.getElementById('descriptionInput');
const addBtn = document.getElementById('addBtn');
const activeList = document.getElementById('activeList');
const completedList = document.getElementById('completedList');
const emptyStateActive = document.getElementById('emptyStateActive');
const emptyStateCompleted = document.getElementById('emptyStateCompleted');
const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const editDescriptionInput = document.getElementById('editDescriptionInput');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

init();

function init() {
    loadTodos();
    attachEventListeners();
    renderTodos();
}

function attachEventListeners() {
    addBtn.addEventListener('click', createTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') createTodo();
    });
    
    saveEditBtn.addEventListener('click', saveEdit);
    cancelEditBtn.addEventListener('click', closeModal);
    editInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveEdit();
    });
    
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) closeModal();
    });
}

function createTodo() {
    const text = todoInput.value.trim();
    if (!text) {
        todoInput.focus();
        return;
    }
    
    const todo = {
        id: Date.now(),
        text: text,
        description: descriptionInput.value.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.unshift(todo);
    saveTodos();
    renderTodos();
    
    todoInput.value = '';
    descriptionInput.value = '';
    todoInput.focus();
}

function loadTodos() {
    todos = [];
}

function saveTodos() {
}

function renderTodos() {
    const activeTodos = todos.filter(t => !t.completed);
    const completedTodos = todos.filter(t => t.completed);
    
    if (activeTodos.length === 0) {
        activeList.style.display = 'none';
        emptyStateActive.style.display = 'block';
    } else {
        activeList.style.display = 'block';
        emptyStateActive.style.display = 'none';
        
        activeList.innerHTML = activeTodos.map(todo => `
            <li class="todo-item">
                <div class="todo-main">
                    <input 
                        type="checkbox" 
                        class="todo-checkbox" 
                        onchange="toggleTodo(${todo.id})"
                    >
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                    <div class="todo-actions">
                        <button class="icon-btn edit-btn" onclick="openEditModal(${todo.id})">
                            Edit
                        </button>
                        <button class="icon-btn delete-btn" onclick="deleteTodo(${todo.id})">
                            Delete
                        </button>
                    </div>
                </div>
                ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
            </li>
        `).join('');
    }
    
    if (completedTodos.length === 0) {
        completedList.style.display = 'none';
        emptyStateCompleted.style.display = 'block';
    } else {
        completedList.style.display = 'block';
        emptyStateCompleted.style.display = 'none';
        
        completedList.innerHTML = completedTodos.map(todo => `
            <li class="todo-item completed">
                <div class="todo-main">
                    <input 
                        type="checkbox" 
                        class="todo-checkbox" 
                        checked
                        onchange="toggleTodo(${todo.id})"
                    >
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                    <div class="todo-actions">
                        <button class="icon-btn edit-btn" onclick="openEditModal(${todo.id})">
                            Edit
                        </button>
                        <button class="icon-btn delete-btn" onclick="deleteTodo(${todo.id})">
                            Delete
                        </button>
                    </div>
                </div>
                ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
            </li>
        `).join('');
    }
}

function getFilteredTodos() {
    return todos;
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function openEditModal(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    editingId = id;
    editInput.value = todo.text;
    editDescriptionInput.value = todo.description || '';
    editModal.classList.add('active');
    editInput.focus();
}

function saveEdit() {
    const text = editInput.value.trim();
    if (!text) {
        editInput.focus();
        return;
    }
    
    const todo = todos.find(t => t.id === editingId);
    if (todo) {
        todo.text = text;
        todo.description = editDescriptionInput.value.trim();
        saveTodos();
        renderTodos();
        closeModal();
    }
}

function closeModal() {
    editModal.classList.remove('active');
    editingId = null;
    editInput.value = '';
    editDescriptionInput.value = '';
}

function deleteTodo(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}