const API_URL = 'http://localhost:3000/api';

// Check backend connection
async function checkConnection() {
    try {
        const response = await fetch('http://localhost:3000/health');
        if (response.ok) {
            showStatus('Kết nối thành công với Backend & Database! 🎉', 'connected');
            loadTasks();
        }
    } catch (error) {
        showStatus('Không thể kết nối với Backend ❌', 'error');
    }
}

function showStatus(message, type) {
    const status = document.getElementById('status');
    status.textContent = message;
    status.className = `status ${type}`;
}

async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        const tasks = await response.json();
        displayTasks(tasks);
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

function displayTasks(tasks) {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            
            
                ${task.title}
                ${task.description ? `${task.description}` : ''}
            
            Xóa
        `;
        taskList.appendChild(li);
    });
}

async function addTask() {
    const title = document.getElementById('taskInput').value.trim();
    const description = document.getElementById('descInput').value.trim();
    
    if (!title) {
        alert('Vui lòng nhập tên task!');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, description }),
        });
        
        if (response.ok) {
            document.getElementById('taskInput').value = '';
            document.getElementById('descInput').value = '';
            loadTasks();
        }
    } catch (error) {
        console.error('Error adding task:', error);
        alert('Không thể thêm task!');
    }
}

async function toggleTask(id, completed) {
    try {
        await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed }),
        });
        loadTasks();
    } catch (error) {
        console.error('Error updating task:', error);
    }
}

async function deleteTask(id) {
    if (!confirm('Bạn có chắc muốn xóa task này?')) {
        return;
    }
    
    try {
        await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
        });
        loadTasks();
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// Initialize
checkConnection();