// DATOS INICIALES
const courses = [
    { id: 1, code: 'SWE-2026', title: 'Ingeniería de Software', color: '#E2E8F0' },
    { id: 2, code: 'MAT-301', title: 'Cálculo Avanzado', color: '#FED7D7' },
    { id: 3, code: 'UXI-105', title: 'Diseño UX/UI', color: '#BEE3F8' }
];

const palette = ['#FED7D7', '#FEEBC8', '#C6F6D5', '#BEE3F8', '#E9D8FD', '#FED7E2', '#CBD5E0', '#007749', '#8B4513', '#2D3748'];
let activeMonth = 2; // Marzo
let activeYear = 2026;

// LOGIN
document.getElementById('login-btn').onclick = () => {
    const u = document.getElementById('email').value;
    const p = document.getElementById('password').value;
    if(u === 'carolina' && p === '1234') {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-app').style.display = 'flex';
        renderHome();
    } else { alert("Acceso: carolina / 1234"); }
};

function logout() { location.reload(); }

// DASHBOARD & COLOR PICKER
function renderHome() {
    hideViews();
    document.getElementById('view-home').style.display = 'block';
    document.getElementById('nav-home').classList.add('active');
    const grid = document.getElementById('courseGrid');
    grid.innerHTML = courses.map(c => `
        <div class="card">
            <div class="card-header" style="background: ${c.color}">
                <button class="palette-btn" onclick="openPalette(event, ${c.id})">🎨</button>
            </div>
            <div class="card-body" onclick="openIntro('${c.title}')" style="cursor:pointer">
                <small style="color:#888">${c.code}</small>
                <h3 style="margin-top:5px">${c.title}</h3>
            </div>
        </div>
    `).join('');
}

function openPalette(e, id) {
    e.stopPropagation();
    const pop = document.getElementById('color-popover');
    pop.style.display = 'block';
    pop.style.top = e.clientY + 'px';
    pop.style.left = (e.clientX - 160) + 'px';
    const grid = document.getElementById('colorPicker');
    grid.innerHTML = palette.map(color => `
        <div class="c-circle" style="background:${color}" onclick="changeCardColor(${id}, '${color}')"></div>
    `).join('');
}

function changeCardColor(id, color) {
    const course = courses.find(c => c.id === id);
    course.color = color;
    document.getElementById('color-popover').style.display = 'none';
    renderHome();
}

// NAVIGATION
function hideViews() {
    document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
}

function toggleProfileDrawer() {
    const drawer = document.getElementById('profile-drawer');
    const overlay = document.getElementById('drawer-overlay');
    
    drawer.classList.toggle('open');
    overlay.classList.toggle('visible');
    
    // Esto hace que el sombrero se "ilumine" cuando el panel está abierto
    const hatIcon = document.querySelector('.icon-hat');
    if(drawer.classList.contains('open')) {
        hatIcon.classList.add('active');
    } else {
        hatIcon.classList.remove('active');
    }
}
// Variable para saber qué materia estamos viendo
let currentCourseName = "";

// 1. Abrir la materia (Intro)
function openIntro(name) {
    currentCourseName = name;
    hideViews(); // Esta función ya la tienes, apaga todo
    document.getElementById('view-course-intro').style.display = 'block';
    // Cambia el texto en todos los lugares que tengan esta clase
    document.querySelectorAll('.course-title-display').forEach(el => el.innerText = name);
}

// 2. Iniciar curso (Ver tarjetas Aqua)
function startCourse() {
    hideViews();
    document.getElementById('view-course-modules').style.display = 'block';
}

function openTemario() {
    hideViews();
    document.getElementById('view-temario').style.display = 'block';
}

function openActivities() {
    hideViews();
    document.getElementById('view-tasks').style.display = 'block';
}

function viewTaskDetail(name) {
    hideViews();
    document.getElementById('view-task-detail').style.display = 'block';
    document.getElementById('displayTaskName').innerText = name;
}

// Función genérica para mostrar cualquier vista por ID
function showView(id) {
    hideViews();
    document.getElementById(id).style.display = 'block';
}

function openActivities() {
    hideViews();
    document.getElementById('view-tasks').style.display = 'block';
    document.getElementById('tasksList').innerHTML = [1,2].map(i => `
        <div style="padding:18px; border-bottom:1px solid #eee; display:flex; justify-content:space-between;">
            <span>Actividad ${i}</span> <span>100 pts</span>
        </div>
    `).join('');
}

// CALIFICACIONES & MODAL
function openGrades() {
    hideViews();
    document.getElementById('view-grades').style.display = 'block';
    document.getElementById('nav-grades-btn').classList.add('active');
    document.getElementById('gradesGrid').innerHTML = courses.map(c => `
        <div class="section-box" style="background:white; padding:20px; border-radius:12px; margin-bottom:12px; display:flex; justify-content:space-between; cursor:pointer; border:1px solid #eee;" onclick="openGradesModal('${c.title}')">
            <strong>${c.title}</strong> <span>95/100</span>
        </div>
    `).join('');
}

function openGradesModal(name) {
    document.getElementById('modal-sub-name').innerText = name;
    document.getElementById('modalActivities').innerHTML = `
        <div style="display:flex; justify-content:space-between; padding:15px 0; border-bottom:1px solid #f9f9f9;">
            <span>Actividad 1: Investigación</span> <strong>100/100</strong>
        </div>
        <div style="display:flex; justify-content:space-between; padding:15px 0; border-bottom:1px solid #f9f9f9;">
            <span>Examen Parcial</span> <strong>90/100</strong>
        </div>
    `;
    document.getElementById('modal-grades').style.display = 'flex';
}

function closeGradesModal() { document.getElementById('modal-grades').style.display = 'none'; }

// APPLE CHATS
const contacts = ["Prof. Armando", "Grupo de Proyecto", "Soporte Tec"];
function openChats() {
    hideViews();
    document.getElementById('view-chats').style.display = 'block';
    document.getElementById('nav-chats-btn').classList.add('active');
    document.getElementById('chatList').innerHTML = contacts.map(c => `
        <div onclick="loadChat('${c}')" style="padding:15px; border-bottom:1px solid #f2f2f7; cursor:pointer;">
            <strong>${c}</strong><br><small style="color:#888">Ver mensaje...</small>
        </div>
    `).join('');
}

function loadChat(name) {
    document.getElementById('activeChatHeader').innerText = name;
    document.getElementById('chatMessages').innerHTML = `
        <div class="msg received">Hola Carolina, ¿tienes dudas con el proyecto?</div>
        <div class="msg sent">Hola, sí. ¿A qué hora puedo pasar a asesoría?</div>
    `;
}

function sendMessage() {
    const inp = document.getElementById('messageInput');
    if(!inp.value) return;
    const m = document.createElement('div');
    m.className = "msg sent"; m.innerText = inp.value;
    document.getElementById('chatMessages').appendChild(m);
    inp.value = "";
}

// CALENDARIO
const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
function openCalendar() {
    hideViews();
    document.getElementById('view-calendar').style.display = 'block';
    document.getElementById('nav-calendar-btn').classList.add('active');
    renderCal();
}

function renderCal() {
    document.getElementById('monthDisplay').innerText = `${months[activeMonth]} ${activeYear}`;
    const grid = document.getElementById('calendarGrid');
    grid.innerHTML = "";
    for(let i=1; i<=30; i++) { grid.innerHTML += `<div class="day-box"><strong>${i}</strong></div>`; }
}

function changeMonth(step) {
    activeMonth += step;
    if(activeMonth > 11) { activeMonth = 0; activeYear++; }
    if(activeMonth < 0) { activeMonth = 11; activeYear--; }
    renderCal();
}

// Cerrar popover al clickear fuera
window.onclick = (e) => {
    if(!e.target.closest('.palette-btn')) document.getElementById('color-popover').style.display = 'none';
};