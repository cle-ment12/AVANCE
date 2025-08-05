const API_BASE_URL = 'https://cole-manually-luther-comparing.trycloudflare.com/api'; // Asegúrate de que esta URL sea accesible

// --- Elementos del DOM ---
const screens = document.querySelectorAll('.screen');
const splashScreen = document.getElementById('splash-screen');
const loginScreen = document.getElementById('login-screen');
const registerScreen = document.getElementById('register-screen');
const registerSuccessScreen = document.getElementById('register-success-screen');
const mainAppScreen = document.getElementById('main-app-screen');
const addTaskScreen = document.getElementById('add-task-screen');
const editTaskScreen = document.getElementById('edit-task-screen');
const addHorarioScreen = document.getElementById('add-horario-screen');
const editHorarioScreen = document.getElementById('edit-horario-screen');
const deleteTaskScreen = document.getElementById('delete-task-screen');
const deleteHorarioScreen = document.getElementById('delete-horario-screen');

// Auth elements
const loginEmailInput = document.getElementById('login-email');
const loginPasswordInput = document.getElementById('login-password');
const loginBtn = document.getElementById('login-btn');
const loginMessage = document.getElementById('login-message');
const registerUsernameInput = document.getElementById('register-username');
const registerEmailInput = document.getElementById('register-email');
const registerPasswordInput = document.getElementById('register-password');
const registerConfirmPasswordInput = document.getElementById('register-confirm-password');
const registerBtn = document.getElementById('register-btn');
const registerMessage = document.getElementById('register-message');
const showRegisterLink = document.getElementById('show-register');
const showLoginLink = document.getElementById('show-login');
const goToLoginBtn = document.getElementById('go-to-login-btn');
const logoutBtn = document.getElementById('logout-btn');

// Main app elements
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const taskList = document.getElementById('task-list');
const addTasKFab = document.getElementById('add-task-fab');
const addHorarioFab = document.getElementById('add-horario-fab');
const addRecordatorioFab = document.getElementById('add-recordatorio-fab'); // Placeholder

// Add Task elements
const addTaskTitleInput = document.getElementById('add-task-title');
const addTaskMateriaInput = document.getElementById('add-task-materia');
const addTaskFechaInput = document.getElementById('add-task-fecha');
const addTaskPrioridadSelect = document.getElementById('add-task-prioridad');
const addTaskDescriptionInput = document.getElementById('add-task-description');
const saveNewTaskBtn = document.getElementById('save-new-task-btn');
const addTaskMessage = document.getElementById('add-task-message');

// Edit Task elements
const editTaskIdInput = document.getElementById('edit-task-id');
const editTaskTitleInput = document.getElementById('edit-task-title');
const editTaskMateriaInput = document.getElementById('edit-task-materia');
const editTaskFechaInput = document.getElementById('edit-task-fecha');
const editTaskPrioridadSelect = document.getElementById('edit-task-prioridad');
const editTaskDescriptionInput = document.getElementById('edit-task-description');
const saveEditTaskBtn = document.getElementById('save-edit-task-btn');
const editTaskMessage = document.getElementById('edit-task-message');

// Delete Task elements
const deleteTaskTitleDisplay = document.getElementById('delete-task-title-display');
const deleteTaskMateriaDisplay = document.getElementById('delete-task-materia-display');
const deleteTaskFechaDisplay = document.getElementById('delete-task-fecha-display');
const deleteTaskPrioridadDisplay = document.getElementById('delete-task-prioridad-display');
const deleteTaskIdConfirm = document.getElementById('delete-task-id-confirm');
const confirmDeleteTaskBtn = document.getElementById('confirm-delete-task-btn');
const deleteTaskMessage = document.getElementById('delete-task-message');

// Add Horario elements (Placeholder)
const addHorarioMateriaInput = document.getElementById('add-horario-materia');
const addHorarioFechaInput = document.getElementById('add-horario-fecha');
const saveNewHorarioBtn = document.getElementById('save-new-horario-btn');
const addHorarioMessage = document.getElementById('add-horario-message');

// Edit Horario elements (Placeholder)
const editHorarioIdInput = document.getElementById('edit-horario-id');
const editHorarioMateriaInput = document.getElementById('edit-horario-materia');
const editHorarioFechaInput = document.getElementById('edit-horario-fecha');
const saveEditHorarioBtn = document.getElementById('save-edit-horario-btn');
const editHorarioMessage = document.getElementById('edit-horario-message');

// Delete Horario elements (Placeholder)
const deleteHorarioMateriaDisplay = document.getElementById('delete-horario-materia-display');
const deleteHorarioFechaDisplay = document.getElementById('delete-horario-fecha-display');
const deleteHorarioIdConfirm = document.getElementById('delete-horario-id-confirm');
const confirmDeleteHorarioBtn = document.getElementById('confirm-delete-horario-btn');
const deleteHorarioMessage = document.getElementById('delete-horario-message');


let currentToken = localStorage.getItem('jwtToken');
let currentUsername = localStorage.getItem('currentUsername');

// --- Funciones de Utilidad ---
function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showMessage(element, msg, type) {
    element.textContent = msg;
    element.className = `message ${type}`;
    element.classList.remove('hidden');
    setTimeout(() => {
        element.classList.add('hidden');
    }, 5000);
}

function formatDateForInput(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

async function fetchAPI(endpoint, method = 'GET', body = null, requiresAuth = true) {
    const headers = {
        'Content-Type': 'application/json',
    };
    if (requiresAuth && currentToken) {
        headers['Authorization'] = `Bearer ${currentToken}`;
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : null,
        });
        const data = await response.json();

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                handleLogout(); // Forzar cierre de sesión si el token es inválido
                throw new Error(data.error || 'Sesión expirada o no autorizada. Por favor, inicia sesión de nuevo.');
            }
            throw new Error(data.error || 'Algo salió mal');
        }
        return data;
    } catch (error) {
        console.error('Error en fetchAPI:', error);
        throw error;
    }
}

// --- Funciones de Autenticación ---
async function handleRegister() {
    const username = registerUsernameInput.value;
    const email = registerEmailInput.value;
    const password = registerPasswordInput.value;
    const confirmPassword = registerConfirmPasswordInput.value;

    if (password !== confirmPassword) {
        showMessage(registerMessage, 'Las contraseñas no coinciden', 'error');
        return;
    }

    try {
        const data = await fetchAPI('/auth/register', 'POST', { username, email, password }, false);
        showMessage(registerMessage, data.message, 'success');
        showScreen('register-success-screen');
        // Clear fields
        registerUsernameInput.value = '';
        registerEmailInput.value = '';
        registerPasswordInput.value = '';
        registerConfirmPasswordInput.value = '';
    } catch (error) {
        showMessage(registerMessage, error.message, 'error');
    }
}

async function handleLogin() {
    const email = loginEmailInput.value;
    const password = loginPasswordInput.value;

    try {
        const data = await fetchAPI('/auth/login', 'POST', { email, password }, false);
        currentToken = data.token;
        currentUsername = data.user.username;
        localStorage.setItem('jwtToken', currentToken);
        localStorage.setItem('currentUsername', currentUsername);
        showMessage(loginMessage, data.message, 'success');
        showScreen('main-app-screen');
        loadTasks();
        // Clear fields
        loginEmailInput.value = '';
        loginPasswordInput.value = '';
    } catch (error) {
        showMessage(loginMessage, error.message, 'error');
    }
}

function handleLogout() {
    currentToken = null;
    currentUsername = null;
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('currentUsername');
    showScreen('login-screen');
    showMessage(loginMessage, 'Sesión cerrada exitosamente', 'success');
}

// --- Funciones de Tareas ---
async function loadTasks() {
    try {
        const tasks = await fetchAPI('/tasks');
        taskList.innerHTML = ''; // Limpiar lista actual
        if (tasks.length === 0) {
            taskList.innerHTML = '<li class="list-item">No hay tareas. ¡Crea una!</li>';
        } else {
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `list-item ${task.completed ? 'completed' : ''}`;
                li.innerHTML = `
                    <div>
                        <strong>${task.title}</strong>
                        <p>Materia: ${task.materia || 'N/A'}</p>
                        <p>Fecha: ${task.fecha ? new Date(task.fecha).toLocaleDateString() : 'N/A'}</p>
                        <p>Prioridad: ${task.prioridad || 'N/A'}</p>
                        <p>${task.description || 'Sin descripción'}</p>
                    </div>
                    <div class="task-actions">
                        <button class="toggle-btn" data-id="${task._id}" data-completed="${task.completed}">
                            ${task.completed ? 'Desmarcar' : 'Completar'}
                        </button>
                        <button class="edit-btn" data-id="${task._id}">Editar</button>
                        <button class="delete-btn" data-id="${task._id}">Eliminar</button>
                    </div>
                `;
                taskList.appendChild(li);
            });
        }
    } catch (error) {
        showMessage(document.getElementById('tasks-view').querySelector('.message') || taskList, error.message, 'error');
    }
}

async function handleCreateTask() {
    const title = addTaskTitleInput.value;
    const materia = addTaskMateriaInput.value;
    const fecha = addTaskFechaInput.value;
    const prioridad = addTaskPrioridadSelect.value;
    const description = addTaskDescriptionInput.value;

    if (!title || !materia || !fecha) {
        showMessage(addTaskMessage, 'Título, Materia y Fecha son requeridos.', 'error');
        return;
    }

    try {
        const data = await fetchAPI('/tasks', 'POST', {
            title, description, materia, fecha, prioridad
        });
        showMessage(addTaskMessage, 'Tarea creada exitosamente', 'success');
        // Clear fields
        addTaskTitleInput.value = '';
        addTaskMateriaInput.value = '';
        addTaskFechaInput.value = '';
        addTaskPrioridadSelect.value = 'Media';
        addTaskDescriptionInput.value = '';
        loadTasks();
        setTimeout(() => showScreen('main-app-screen'), 1000); // Go back to main screen
    } catch (error) {
        showMessage(addTaskMessage, error.message, 'error');
    }
}

async function handleEditTask(taskId) {
    try {
        const task = await fetchAPI(`/tasks/${taskId}`);
        editTaskIdInput.value = task._id;
        editTaskTitleInput.value = task.title;
        editTaskMateriaInput.value = task.materia || '';
        editTaskFechaInput.value = formatDateForInput(task.fecha);
        editTaskPrioridadSelect.value = task.prioridad || 'Media';
        editTaskDescriptionInput.value = task.description || '';
        showScreen('edit-task-screen');
    } catch (error) {
        showMessage(editTaskMessage, error.message, 'error');
    }
}

async function handleSaveEditTask() {
    const id = editTaskIdInput.value;
    const title = editTaskTitleInput.value;
    const materia = editTaskMateriaInput.value;
    const fecha = editTaskFechaInput.value;
    const prioridad = editTaskPrioridadSelect.value;
    const description = editTaskDescriptionInput.value;

    if (!title || !materia || !fecha) {
        showMessage(editTaskMessage, 'Título, Materia y Fecha son requeridos.', 'error');
        return;
    }

    try {
        const data = await fetchAPI(`/tasks/${id}`, 'PUT', {
            title, description, materia, fecha, prioridad
        });
        showMessage(editTaskMessage, 'Tarea actualizada exitosamente', 'success');
        loadTasks();
        setTimeout(() => showScreen('main-app-screen'), 1000);
    } catch (error) {
        showMessage(editTaskMessage, error.message, 'error');
    }
}

async function handleDeleteTask(taskId) {
    try {
        const task = await fetchAPI(`/tasks/${taskId}`);
        deleteTaskIdConfirm.value = task._id;
        deleteTaskTitleDisplay.textContent = task.title;
        deleteTaskMateriaDisplay.textContent = task.materia || 'N/A';
        deleteTaskFechaDisplay.textContent = task.fecha ? new Date(task.fecha).toLocaleDateString() : 'N/A';
        deleteTaskPrioridadDisplay.textContent = task.prioridad || 'N/A';
        showScreen('delete-task-screen');
    } catch (error) {
        showMessage(deleteTaskMessage, error.message, 'error');
    }
}

async function handleConfirmDeleteTask() {
    const id = deleteTaskIdConfirm.value;
    try {
        const data = await fetchAPI(`/tasks/${id}`, 'DELETE');
        showMessage(deleteTaskMessage, data.message, 'success');
        loadTasks();
        setTimeout(() => showScreen('main-app-screen'), 1000);
    } catch (error) {
        showMessage(deleteTaskMessage, error.message, 'error');
    }
}

async function handleToggleTaskCompleted(taskId, currentCompleted) {
    try {
        const data = await fetchAPI(`/tasks/${taskId}`, 'PUT', { completed: !currentCompleted });
        showMessage(document.getElementById('tasks-view').querySelector('.message') || taskList, `Tarea ${data.completed ? 'completada' : 'desmarcada'}`, 'success');
        loadTasks();
    } catch (error) {
        showMessage(document.getElementById('tasks-view').querySelector('.message') || taskList, error.message, 'error');
    }
}

// --- Funciones de Horarios (Placeholder - No conectadas al backend) ---
async function handleCreateHorario() {
    const materia = addHorarioMateriaInput.value;
    const fecha = addHorarioFechaInput.value;

    if (!materia || !fecha) {
        showMessage(addHorarioMessage, 'Materia y Fecha son requeridos.', 'error');
        return;
    }
    showMessage(addHorarioMessage, 'Horario guardado (solo frontend)', 'success');
    // Aquí iría la lógica para enviar al backend si hubiera un modelo de Horario
    addHorarioMateriaInput.value = '';
    addHorarioFechaInput.value = '';
    setTimeout(() => showScreen('main-app-screen'), 1000);
}

async function handleEditHorario(horarioId) {
    // Lógica para cargar datos del horario (placeholder)
    editHorarioIdInput.value = horarioId;
    editHorarioMateriaInput.value = 'Materia de ejemplo';
    editHorarioFechaInput.value = '2025-08-10';
    showScreen('edit-horario-screen');
}

async function handleSaveEditHorario() {
    const id = editHorarioIdInput.value;
    const materia = editHorarioMateriaInput.value;
    const fecha = editHorarioFechaInput.value;
    showMessage(editHorarioMessage, 'Horario actualizado (solo frontend)', 'success');
    // Aquí iría la lógica para enviar al backend
    setTimeout(() => showScreen('main-app-screen'), 1000);
}

async function handleDeleteHorario(horarioId) {
    // Lógica para cargar datos del horario (placeholder)
    deleteHorarioIdConfirm.value = horarioId;
    deleteHorarioMateriaDisplay.textContent = 'Materia de ejemplo';
    deleteHorarioFechaDisplay.textContent = '2025-08-10';
    showScreen('delete-horario-screen');
}

async function handleConfirmDeleteHorario() {
    showMessage(deleteHorarioMessage, 'Horario eliminado (solo frontend)', 'success');
    // Aquí iría la lógica para enviar al backend
    setTimeout(() => showScreen('main-app-screen'), 1000);
}


// --- Event Listeners ---
// Auth
loginBtn.addEventListener('click', handleLogin);
registerBtn.addEventListener('click', handleRegister);
logoutBtn.addEventListener('click', handleLogout);
showRegisterLink.addEventListener('click', (e) => { e.preventDefault(); showScreen('register-screen'); });
showLoginLink.addEventListener('click', (e) => { e.preventDefault(); showScreen('login-screen'); });
goToLoginBtn.addEventListener('click', () => showScreen('login-screen'));

// Back buttons
document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetScreenId = e.target.dataset.target;
        showScreen(targetScreenId);
        if (targetScreenId === 'main-app-screen') {
            loadTasks(); // Reload tasks when returning to main screen
        }
    });
});

// Tabs
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(button.dataset.target).classList.add('active');
    });
});

// FABs
addTasKFab.addEventListener('click', () => showScreen('add-task-screen'));
addHorarioFab.addEventListener('click', () => showScreen('add-horario-screen'));
addRecordatorioFab.addEventListener('click', () => showMessage(document.getElementById('recordatorios-view').querySelector('.message') || document.getElementById('recordatorios-list'), 'Funcionalidad de recordatorios no implementada aún.', 'error')); // Placeholder

// Task actions
saveNewTaskBtn.addEventListener('click', handleCreateTask);
saveEditTaskBtn.addEventListener('click', handleSaveEditTask);
confirmDeleteTaskBtn.addEventListener('click', handleConfirmDeleteTask);

taskList.addEventListener('click', (e) => {
    const taskId = e.target.dataset.id;
    if (e.target.classList.contains('toggle-btn')) {
        const currentCompleted = e.target.dataset.completed === 'true';
        handleToggleTaskCompleted(taskId, currentCompleted);
    } else if (e.target.classList.contains('edit-btn')) {
        handleEditTask(taskId);
    } else if (e.target.classList.contains('delete-btn')) {
        handleDeleteTask(taskId);
    }
});

// Horario actions (Placeholder)
saveNewHorarioBtn.addEventListener('click', handleCreateHorario);
saveEditHorarioBtn.addEventListener('click', handleSaveEditHorario);
confirmDeleteHorarioBtn.addEventListener('click', handleConfirmDeleteHorario);


// --- Inicialización ---
document.addEventListener('DOMContentLoaded', () => {
    // Simulate splash screen
    setTimeout(() => {
        if (currentToken) {
            showScreen('main-app-screen');
            loadTasks();
        } else {
            showScreen('login-screen');
        }
    }, 2000); // Show splash for 2 seconds
});

// Update time display
function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.querySelector('.time').textContent = `${hours}:${minutes}`;
}
setInterval(updateTime, 1000);
updateTime(); // Initial call

