let tasks = [];

const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

function playPop() {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, context.currentTime + 0.15);

    gainNode.gain.setValueAtTime(0.3, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.15);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 0.15);
}

function handleSubmission(event) {
    event.preventDefault();

    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;

    if (!taskName || !taskDeadline) {
        alert('Task name and deadline are required!');
        return;
    }

    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });
    playPop();
    render();
}

function render() {
    taskTable.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td><button onclick="markTaskComplete(this)">Complete</button></td>
            <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
    `).join('');
}

function markTaskComplete(button) {
    const row = button.closest('tr');
    row.classList.toggle('complete');
}

function removeTask(button) {
    const row = button.closest('tr');
    const rowIndex = row.rowIndex;
    tasks.splice(rowIndex, 1);
    playPop();
    render();
}

function init() {
    taskTable.innerHTML = '';
    tasks = [];
    render();
}

taskForm.addEventListener('submit', handleSubmission);
init();