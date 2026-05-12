let tasks = [];

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    
    if (text === '') return;
    
    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });
    
    input.value = '';
    renderTasks();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        if (task.done) li.classList.add('done');
        
        li.innerHTML = `
            <input type="checkbox" ${task.done ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span style="flex:1">${task.text}</span>
            <button class="delete" onclick="deleteTask(${task.id})">Sil</button>
        `;
        list.appendChild(li);
    });
    
    document.getElementById('totalCount').textContent = tasks.length;
    document.getElementById('doneCount').textContent = 
        tasks.filter(t => t.done).length;
}
