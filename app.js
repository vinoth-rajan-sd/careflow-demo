const loginView = document.querySelector('#login-view');
const appView = document.querySelector('#app-view');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const passwordInput = document.querySelector('#password');
const passwordToggle = document.querySelector('#toggle-password');

const patients = [
  { name: 'Olivia Martinez', initials: 'OM', id: 'CF-20481', visit: 'Today, 9:30 AM', status: 'Active', color: 'aqua' },
  { name: 'Ethan Wilson', initials: 'EW', id: 'CF-20477', visit: 'Yesterday', status: 'Follow-up', color: 'rose' },
  { name: 'Sophia Chen', initials: 'SC', id: 'CF-20462', visit: 'Dec 10, 2026', status: 'Active', color: 'gold' },
  { name: 'Noah Thompson', initials: 'NT', id: 'CF-20458', visit: 'Dec 09, 2026', status: 'Active', color: '' }
];

const palette = ['aqua', 'rose', 'gold', ''];
let calendarMonth = new Date();
calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
let selectedDate = new Date();

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function buildAppointments() {
  const base = new Date();
  const appointments = [
    { offset: 1, name: 'Olivia Martinez', type: 'Annual wellness visit', time: '9:30 AM', duration: '30 min', initials: 'OM' },
    { offset: 2, name: 'Ethan Wilson', type: 'Follow-up consultation', time: '10:15 AM', duration: '30 min', initials: 'EW' },
    { offset: 4, name: 'Sophia Chen', type: 'Lab results review', time: '11:00 AM', duration: '20 min', initials: 'SC' },
    { offset: 6, name: 'Noah Thompson', type: 'New patient consultation', time: '1:30 PM', duration: '45 min', initials: 'NT' }
  ];
  return appointments.map((appointment, index) => {
    const date = new Date(base.getFullYear(), base.getMonth(), base.getDate() + appointment.offset);
    return { ...appointment, date, key: localDateKey(date), color: palette[index] };
  });
}

const appointments = buildAppointments();

function renderAppointments() {
  const list = document.querySelector('#appointment-list');
  const upcoming = appointments
    .filter((appointment) => appointment.date >= new Date(new Date().setHours(0, 0, 0, 0)))
    .slice(0, 4);

  list.innerHTML = upcoming.map((appointment) => {
    const day = appointment.date.toLocaleDateString(undefined, { day: '2-digit' });
    const weekday = appointment.date.toLocaleDateString(undefined, { weekday: 'short' });
    return `<article class="appointment-row">
      <div class="date-tile"><strong>${day}</strong><span>${weekday}</span></div>
      <div class="appointment-person">
        <span class="patient-avatar ${appointment.color}">${appointment.initials}</span>
        <span><strong>${appointment.name}</strong><small>${appointment.type}</small></span>
      </div>
      <div class="appointment-time">${appointment.time}<span>${appointment.duration}</span></div>
    </article>`;
  }).join('');
}

function renderCalendar() {
  const grid = document.querySelector('#calendar-grid');
  const monthTitle = document.querySelector('#month-title');
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPreviousMonth = new Date(year, month, 0).getDate();
  const todayKey = localDateKey(new Date());
  const appointmentDates = new Set(appointments.map((appointment) => appointment.key));
  const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  monthTitle.textContent = calendarMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  grid.innerHTML = weekdays.map((day) => `<span class="calendar-weekday" role="columnheader">${day}</span>`).join('');

  for (let cell = 0; cell < 42; cell += 1) {
    let date;
    let muted = false;
    if (cell < startOffset) {
      date = new Date(year, month - 1, daysInPreviousMonth - startOffset + cell + 1);
      muted = true;
    } else if (cell >= startOffset + daysInMonth) {
      date = new Date(year, month + 1, cell - startOffset - daysInMonth + 1);
      muted = true;
    } else {
      date = new Date(year, month, cell - startOffset + 1);
    }

    const key = localDateKey(date);
    const classes = ['calendar-day'];
    if (muted) classes.push('muted');
    if (key === todayKey) classes.push('today');
    if (key === localDateKey(selectedDate)) classes.push('selected');
    if (appointmentDates.has(key)) classes.push('has-appointment');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = classes.join(' ');
    button.textContent = String(date.getDate());
    button.setAttribute('role', 'gridcell');
    button.setAttribute('aria-label', date.toLocaleDateString(undefined, { dateStyle: 'full' }));
    if (appointmentDates.has(key)) button.setAttribute('title', 'Appointment scheduled');
    button.addEventListener('click', () => {
      selectedDate = date;
      renderCalendar();
    });
    grid.append(button);
  }
}

function renderPatients(searchTerm = '') {
  const rows = document.querySelector('#patient-rows');
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const matchingPatients = patients.filter((patient) =>
    `${patient.name} ${patient.id} ${patient.status}`.toLowerCase().includes(normalizedSearch)
  );

  rows.innerHTML = matchingPatients.map((patient) => `
    <tr>
      <td><span class="table-person"><span class="patient-avatar ${patient.color}">${patient.initials}</span>${patient.name}</span></td>
      <td class="patient-id">${patient.id}</td>
      <td>${patient.visit}</td>
      <td><span class="status-pill ${patient.status === 'Follow-up' ? 'follow-up' : ''}">${patient.status}</span></td>
      <td><button class="row-action" type="button" aria-label="More options for ${patient.name}">···</button></td>
    </tr>`).join('');

  document.querySelector('#empty-search').hidden = matchingPatients.length > 0;
}

function showDashboard() {
  loginView.hidden = true;
  appView.hidden = false;
  const today = new Date();
  const greeting = today.getHours() < 12 ? 'Good morning' : today.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  document.querySelector('.welcome-row h1').firstChild.textContent = `${greeting}, Jordan `;
  document.querySelector('#today-label').textContent = today.toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
  });
  renderAppointments();
  renderCalendar();
  renderPatients();
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.querySelector('#username').value.trim();
  const password = passwordInput.value;
  if (username === 'demo' && password === 'demo123') {
    loginError.hidden = true;
    showDashboard();
    return;
  }
  loginError.hidden = false;
});

passwordToggle.addEventListener('click', () => {
  const showingPassword = passwordInput.type === 'text';
  passwordInput.type = showingPassword ? 'password' : 'text';
  passwordToggle.textContent = showingPassword ? 'Show' : 'Hide';
  passwordToggle.setAttribute('aria-label', showingPassword ? 'Show password' : 'Hide password');
});

document.querySelector('#logout-button').addEventListener('click', () => {
  appView.hidden = true;
  loginView.hidden = false;
  loginForm.reset();
  loginError.hidden = true;
  document.querySelector('#username').focus();
});

document.querySelector('#prev-month').addEventListener('click', () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
  renderCalendar();
});
document.querySelector('#next-month').addEventListener('click', () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
  renderCalendar();
});
document.querySelector('#patient-search').addEventListener('input', (event) => {
  renderPatients(event.target.value);
});
document.querySelector('#new-appointment').addEventListener('click', () => {
  window.alert('Appointment scheduling is a preview feature. Connect this button to your scheduling workflow.');
});
document.querySelector('#view-all').addEventListener('click', () => {
  document.querySelector('#calendar').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
