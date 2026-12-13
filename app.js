const loginView = document.querySelector('#login-view');
const appView = document.querySelector('#app-view');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const passwordInput = document.querySelector('#password');
const passwordToggle = document.querySelector('#toggle-password');
const appointmentDialog = document.querySelector('#appointment-dialog');
const APPOINTMENTS_STORAGE_KEY = 'careflow-demo-booked-appointments';

const doctors = [
  { id: 'dr-shah', name: 'Dr. Maya Shah', specialty: 'General physician', focus: 'Primary care and preventive wellness', availability: 'Monday–Friday · 9:00 AM–4:00 PM' },
  { id: 'dr-brooks', name: 'Dr. Henry Brooks', specialty: 'Cardiologist', focus: 'Heart health and cardiovascular follow-up', availability: 'Monday–Friday · 9:00 AM–4:00 PM' },
  { id: 'dr-patel', name: 'Dr. Anika Patel', specialty: 'OB-GYN & women\'s health', focus: 'Prenatal care and women’s wellness', availability: 'Monday–Friday · 9:00 AM–4:00 PM' },
  { id: 'dr-chen', name: 'Dr. Lucas Chen', specialty: 'Pediatrician', focus: 'Child and adolescent health', availability: 'Monday–Friday · 9:00 AM–4:00 PM' },
  { id: 'dr-rossi', name: 'Dr. Sofia Rossi', specialty: 'Dermatologist', focus: 'Skin health and dermatology', availability: 'Monday–Friday · 9:00 AM–4:00 PM' },
  { id: 'dr-okafor', name: 'Dr. Daniel Okafor', specialty: 'Endocrinologist', focus: 'Diabetes and thyroid care', availability: 'Monday–Friday · 9:00 AM–4:00 PM' },
  { id: 'dr-morgan', name: 'Dr. Elise Morgan', specialty: 'Neurologist', focus: 'Neurology and headache care', availability: 'Monday–Friday · 9:00 AM–4:00 PM' }
];

const patients = [
  { name: 'Olivia Martinez', initials: 'OM', id: 'CF-20481', visit: 'Dec 08, 2026', status: 'Active', color: 'aqua', age: 34, gender: 'Female', phone: '(555) 010-2041', concern: 'Annual wellness', conditions: ['Seasonal allergies', 'Mild asthma'], allergies: ['Pollen'], medications: ['Cetirizine 10 mg as needed', 'Albuterol inhaler'], history: [{ date: '2026-12-08', title: 'Annual wellness visit', doctor: 'Dr. Maya Shah', notes: 'Routine preventive visit. Reports stable asthma symptoms and regular exercise.', vitals: 'BP 118/76 · Pulse 72 · Temp 36.7°C' }, { date: '2026-06-11', title: 'Asthma follow-up', doctor: 'Dr. Maya Shah', notes: 'Symptoms well controlled. Reviewed inhaler technique and seasonal triggers.', vitals: 'BP 116/74 · Pulse 70 · Temp 36.6°C' }] },
  { name: 'Ethan Wilson', initials: 'EW', id: 'CF-20477', visit: 'Dec 05, 2026', status: 'Follow-up', color: 'rose', age: 52, gender: 'Male', phone: '(555) 010-2042', concern: 'Blood pressure review', conditions: ['Hypertension', 'High cholesterol'], allergies: ['No known allergies'], medications: ['Lisinopril 10 mg daily', 'Atorvastatin 20 mg daily'], history: [{ date: '2026-12-05', title: 'Blood pressure follow-up', doctor: 'Dr. Maya Shah', notes: 'Home readings improving; continue current plan and log readings weekly.', vitals: 'BP 132/82 · Pulse 76 · Temp 36.8°C' }, { date: '2026-09-16', title: 'Cardiology consultation', doctor: 'Dr. Henry Brooks', notes: 'Exercise tolerance normal. Lifestyle changes and lipid panel follow-up discussed.', vitals: 'BP 138/86 · Pulse 78 · Temp 36.7°C' }] },
  { name: 'Sophia Chen', initials: 'SC', id: 'CF-20462', visit: 'Dec 03, 2026', status: 'Active', color: 'gold', age: 29, gender: 'Female', phone: '(555) 010-2043', concern: 'Prenatal care', conditions: ['Pregnancy, 24 weeks'], allergies: ['No known allergies'], medications: ['Prenatal vitamin daily'], history: [{ date: '2026-12-03', title: 'Prenatal checkup', doctor: 'Dr. Anika Patel', notes: 'Routine second-trimester check. Patient reports feeling well; prenatal care plan reviewed.', vitals: 'BP 112/70 · Pulse 82 · Temp 36.6°C' }] },
  { name: 'Noah Thompson', initials: 'NT', id: 'CF-20458', visit: 'Nov 29, 2026', status: 'Active', color: '', age: 8, gender: 'Male', phone: '(555) 010-2044', concern: 'Well-child visit', conditions: ['Eczema'], allergies: ['Peanuts'], medications: ['Moisturizing cream as needed'], history: [{ date: '2026-11-29', title: 'Well-child visit', doctor: 'Dr. Lucas Chen', notes: 'Growth and development on track. Skin care and allergy precautions reviewed.', vitals: 'BP 104/66 · Pulse 88 · Temp 36.8°C' }] },
  { name: 'Ava Johnson', initials: 'AJ', id: 'CF-20453', visit: 'Dec 01, 2026', status: 'Monitoring', color: 'aqua', age: 43, gender: 'Female', phone: '(555) 010-2045', concern: 'Thyroid monitoring', conditions: ['Hypothyroidism'], allergies: ['Latex'], medications: ['Levothyroxine 50 mcg daily'], history: [{ date: '2026-12-01', title: 'Thyroid review', doctor: 'Dr. Daniel Okafor', notes: 'Energy stable. Thyroid labs reviewed; maintain current dose and routine monitoring.', vitals: 'BP 120/78 · Pulse 68 · Temp 36.5°C' }] },
  { name: 'Liam Patel', initials: 'LP', id: 'CF-20449', visit: 'Nov 27, 2026', status: 'Active', color: 'rose', age: 61, gender: 'Male', phone: '(555) 010-2046', concern: 'Cardiac health', conditions: ['Atrial fibrillation', 'Hypertension'], allergies: ['No known allergies'], medications: ['Apixaban 5 mg twice daily', 'Metoprolol 25 mg daily'], history: [{ date: '2026-11-27', title: 'Cardiology follow-up', doctor: 'Dr. Henry Brooks', notes: 'No recent palpitations. Medication adherence confirmed; continue monitoring.', vitals: 'BP 126/80 · Pulse 72 · Temp 36.7°C' }] },
  { name: 'Mia Robinson', initials: 'MR', id: 'CF-20443', visit: 'Nov 25, 2026', status: 'Follow-up', color: 'gold', age: 37, gender: 'Female', phone: '(555) 010-2047', concern: 'Migraine follow-up', conditions: ['Migraine'], allergies: ['Sulfa medications'], medications: ['Sumatriptan 50 mg as needed'], history: [{ date: '2026-11-25', title: 'Headache follow-up', doctor: 'Dr. Elise Morgan', notes: 'Headache frequency reduced. Discussed sleep routine and symptom tracking.', vitals: 'BP 116/72 · Pulse 74 · Temp 36.6°C' }] },
  { name: 'Mason Garcia', initials: 'MG', id: 'CF-20438', visit: 'Nov 22, 2026', status: 'Active', color: '', age: 46, gender: 'Male', phone: '(555) 010-2048', concern: 'Skin check', conditions: ['Seasonal allergies'], allergies: ['No known allergies'], medications: ['Loratadine 10 mg as needed'], history: [{ date: '2026-11-22', title: 'Skin evaluation', doctor: 'Dr. Sofia Rossi', notes: 'Benign-appearing spots reviewed. Sun protection and routine self-checks discussed.', vitals: 'BP 122/78 · Pulse 70 · Temp 36.7°C' }] },
  { name: 'Isabella Davis', initials: 'ID', id: 'CF-20432', visit: 'Nov 19, 2026', status: 'Monitoring', color: 'aqua', age: 31, gender: 'Female', phone: '(555) 010-2049', concern: 'Women\'s health', conditions: ['Iron-deficiency anemia'], allergies: ['No known allergies'], medications: ['Ferrous sulfate 325 mg daily'], history: [{ date: '2026-11-19', title: 'Women\'s health visit', doctor: 'Dr. Anika Patel', notes: 'Reports improved energy. Continue iron supplement; repeat blood count planned.', vitals: 'BP 110/68 · Pulse 78 · Temp 36.6°C' }] },
  { name: 'James Miller', initials: 'JM', id: 'CF-20427', visit: 'Nov 16, 2026', status: 'Active', color: 'rose', age: 57, gender: 'Male', phone: '(555) 010-2050', concern: 'Diabetes management', conditions: ['Type 2 diabetes'], allergies: ['No known allergies'], medications: ['Metformin 500 mg twice daily'], history: [{ date: '2026-11-16', title: 'Diabetes review', doctor: 'Dr. Daniel Okafor', notes: 'Reviewed meal planning and activity goals. Home glucose log discussed.', vitals: 'BP 124/80 · Pulse 73 · Temp 36.7°C' }] },
  { name: 'Amelia Brown', initials: 'AB', id: 'CF-20421', visit: 'Nov 13, 2026', status: 'Follow-up', color: 'gold', age: 24, gender: 'Female', phone: '(555) 010-2051', concern: 'Preventive care', conditions: ['Anxiety'], allergies: ['No known allergies'], medications: ['None reported'], history: [{ date: '2026-11-13', title: 'Preventive care visit', doctor: 'Dr. Maya Shah', notes: 'Discussed sleep, stress management, and available support resources.', vitals: 'BP 114/72 · Pulse 80 · Temp 36.6°C' }] },
  { name: 'Benjamin Lee', initials: 'BL', id: 'CF-20416', visit: 'Nov 10, 2026', status: 'Active', color: '', age: 5, gender: 'Male', phone: '(555) 010-2052', concern: 'Pediatric checkup', conditions: ['Recurrent ear infections'], allergies: ['Amoxicillin'], medications: ['None reported'], history: [{ date: '2026-11-10', title: 'Pediatric follow-up', doctor: 'Dr. Lucas Chen', notes: 'No current symptoms. Hearing and general development reviewed with parent.', vitals: 'BP 98/62 · Pulse 92 · Temp 36.8°C' }] },
  { name: 'Charlotte Garcia', initials: 'CG', id: 'CF-20411', visit: 'Nov 07, 2026', status: 'Monitoring', color: 'aqua', age: 68, gender: 'Female', phone: '(555) 010-2053', concern: 'Heart health', conditions: ['Coronary artery disease', 'High cholesterol'], allergies: ['Iodine'], medications: ['Aspirin 81 mg daily', 'Rosuvastatin 10 mg daily'], history: [{ date: '2026-11-07', title: 'Cardiology check-in', doctor: 'Dr. Henry Brooks', notes: 'Stable exercise tolerance. Cardiac risk factors and medication plan reviewed.', vitals: 'BP 128/76 · Pulse 66 · Temp 36.5°C' }] },
  { name: 'Elijah Anderson', initials: 'EA', id: 'CF-20406', visit: 'Nov 04, 2026', status: 'Active', color: 'rose', age: 40, gender: 'Male', phone: '(555) 010-2054', concern: 'Joint pain', conditions: ['Knee osteoarthritis'], allergies: ['No known allergies'], medications: ['Acetaminophen 500 mg as needed'], history: [{ date: '2026-11-04', title: 'Joint pain assessment', doctor: 'Dr. Maya Shah', notes: 'Activity modification and low-impact exercise options discussed.', vitals: 'BP 122/76 · Pulse 72 · Temp 36.7°C' }] },
  { name: 'Harper Thomas', initials: 'HT', id: 'CF-20401', visit: 'Nov 01, 2026', status: 'Follow-up', color: 'gold', age: 35, gender: 'Female', phone: '(555) 010-2055', concern: 'Prenatal care', conditions: ['Pregnancy, 12 weeks'], allergies: ['No known allergies'], medications: ['Prenatal vitamin daily'], history: [{ date: '2026-11-01', title: 'Initial prenatal visit', doctor: 'Dr. Anika Patel', notes: 'Pregnancy history reviewed. Nutrition, prenatal screening, and follow-up schedule discussed.', vitals: 'BP 108/68 · Pulse 84 · Temp 36.6°C' }] },
  { name: 'Lucas Moore', initials: 'LM', id: 'CF-20396', visit: 'Oct 29, 2026', status: 'Active', color: '', age: 15, gender: 'Male', phone: '(555) 010-2056', concern: 'Acne care', conditions: ['Acne'], allergies: ['No known allergies'], medications: ['Topical benzoyl peroxide 2.5%'], history: [{ date: '2026-10-29', title: 'Dermatology follow-up', doctor: 'Dr. Sofia Rossi', notes: 'Skin care routine reviewed. Continue topical treatment as directed.', vitals: 'BP 110/70 · Pulse 76 · Temp 36.7°C' }] },
  { name: 'Evelyn Jackson', initials: 'EJ', id: 'CF-20390', visit: 'Oct 26, 2026', status: 'Monitoring', color: 'aqua', age: 73, gender: 'Female', phone: '(555) 010-2057', concern: 'Memory assessment', conditions: ['Mild cognitive impairment'], allergies: ['Codeine'], medications: ['Donepezil 5 mg nightly'], history: [{ date: '2026-10-26', title: 'Neurology follow-up', doctor: 'Dr. Elise Morgan', notes: 'Patient and family report no major changes. Daily routine and support plan reviewed.', vitals: 'BP 130/78 · Pulse 68 · Temp 36.5°C' }] },
  { name: 'Alexander White', initials: 'AW', id: 'CF-20385', visit: 'Oct 23, 2026', status: 'Active', color: 'rose', age: 49, gender: 'Male', phone: '(555) 010-2058', concern: 'Thyroid follow-up', conditions: ['Hyperthyroidism'], allergies: ['No known allergies'], medications: ['Methimazole 5 mg daily'], history: [{ date: '2026-10-23', title: 'Endocrinology review', doctor: 'Dr. Daniel Okafor', notes: 'Symptoms stable. Medication tolerance and recent thyroid tests reviewed.', vitals: 'BP 118/74 · Pulse 72 · Temp 36.6°C' }] },
  { name: 'Abigail Harris', initials: 'AH', id: 'CF-20379', visit: 'Oct 20, 2026', status: 'Follow-up', color: 'gold', age: 27, gender: 'Female', phone: '(555) 010-2059', concern: 'Women\'s health', conditions: ['Polycystic ovary syndrome'], allergies: ['No known allergies'], medications: ['Metformin 500 mg daily'], history: [{ date: '2026-10-20', title: 'Women\'s health follow-up', doctor: 'Dr. Anika Patel', notes: 'Discussed cycle tracking, nutrition, and follow-up lab work.', vitals: 'BP 112/70 · Pulse 76 · Temp 36.7°C' }] },
  { name: 'Daniel Martin', initials: 'DM', id: 'CF-20374', visit: 'Oct 17, 2026', status: 'Active', color: '', age: 64, gender: 'Male', phone: '(555) 010-2060', concern: 'Preventive checkup', conditions: ['Benign prostatic hyperplasia'], allergies: ['No known allergies'], medications: ['Tamsulosin 0.4 mg daily'], history: [{ date: '2026-10-17', title: 'Annual preventive visit', doctor: 'Dr. Maya Shah', notes: 'Routine health maintenance visit. Current symptoms and medication plan reviewed.', vitals: 'BP 126/78 · Pulse 70 · Temp 36.6°C' }] }
];

const palette = ['aqua', 'rose', 'gold', ''];
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedDate = new Date();
selectedDate.setHours(0, 0, 0, 0);
let selectedPatientId = null;
let calendarDoctorId = 'all';
let selectedDoctorId = null;
let selectedDoctorDate = localDateKey(new Date());
let returnViewId = 'overview';

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateFromKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function patientById(id) {
  return patients.find((patient) => patient.id === id);
}

function addSampleConsultations() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  patients.forEach((patient, index) => {
    const doctorIndexes = [index % doctors.length, (index + 3) % doctors.length];
    doctorIndexes.forEach((doctorIndex, visitIndex) => {
      const doctor = doctors[doctorIndex];
      if (patient.history.some((record) => record.doctor === doctor.name)) return;
      const date = new Date(today);
      date.setDate(today.getDate() - 24 - (index * 3) - (visitIndex * 12));
      patient.history.push({
        date: localDateKey(date),
        title: `${doctor.specialty} consultation`,
        doctor: doctor.name,
        notes: `Sample ${doctor.specialty.toLowerCase()} visit for ${patient.concern.toLowerCase()}. Relevant history, current concerns, and follow-up plan were reviewed.`,
        vitals: `Sample vitals: BP ${112 + (index % 17)}/${68 + (index % 9)} · Pulse ${66 + (index % 23)} · Temp 36.${5 + (index % 4)}°C`
      });
    });
  });
}

addSampleConsultations();

function buildAppointments() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return patients.map((patient, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + ((index * 3) % 29) - (index % 4 === 0 ? 2 : 0));
    const hour = 9 + Math.floor(index / 7);
    const minute = index % 2 ? 30 : 0;
    const time = new Date(2000, 0, 1, hour, minute).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const doctor = doctors[index % doctors.length];
    return {
      patientId: patient.id,
      name: patient.name,
      initials: patient.initials,
      type: index % 3 === 0 ? 'Follow-up consultation' : patient.concern,
      time,
      startMinutes: hour * 60 + minute,
      duration: '30 min',
      doctorId: doctor.id,
      doctorName: doctor.name,
      date,
      key: localDateKey(date),
      color: palette[index % palette.length]
    };
  });
}

const appointments = buildAppointments();

function populateSelects() {
  const doctorOptions = doctors.map((doctor) => `<option value="${doctor.id}">${doctor.name} · ${doctor.specialty}</option>`).join('');
  document.querySelector('#appointment-doctor').innerHTML = doctorOptions;
  document.querySelector('#calendar-doctor-filter').insertAdjacentHTML('beforeend', doctors.map((doctor) => `<option value="${doctor.id}">${doctor.name}</option>`).join(''));
  document.querySelector('#appointment-patient').innerHTML = patients.map((patient) => `<option value="${patient.id}">${patient.name} · ${patient.id}</option>`).join('');
}

function renderAppointments() {
  const list = document.querySelector('#appointment-list');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = appointments
    .filter((appointment) => appointment.date >= today)
    .sort((a, b) => a.date - b.date || a.startMinutes - b.startMinutes)
    .slice(0, 4);

  list.innerHTML = upcoming.map((appointment) => {
    const day = appointment.date.toLocaleDateString(undefined, { day: '2-digit' });
    const weekday = appointment.date.toLocaleDateString(undefined, { weekday: 'short' });
    return `<article class="appointment-row">
      <div class="date-tile"><strong>${day}</strong><span>${weekday}</span></div>
      <div class="appointment-person">
        <span class="patient-avatar ${appointment.color}">${appointment.initials}</span>
        <span><strong>${appointment.name}</strong><small>${appointment.type} · ${appointment.doctorName}</small></span>
      </div>
      <div class="appointment-time">${appointment.time}<span>${appointment.duration}</span></div>
    </article>`;
  }).join('') || '<p class="empty-search">No upcoming appointments.</p>';
  document.querySelector('#today-appointment-count').textContent = String(appointments.filter((appointment) => appointment.key === localDateKey(new Date())).length);
}

function showAppNotice(message, kind = 'success') {
  const notice = document.querySelector('#app-notice');
  notice.textContent = message;
  notice.className = `app-notice ${kind}`;
  notice.hidden = false;
}

function loadSavedAppointments() {
  try {
    const savedJson = window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!savedJson) return [];
    const savedAppointments = JSON.parse(savedJson);
    if (!Array.isArray(savedAppointments)) throw new TypeError('Saved appointments must be a list.');

    const restored = [];
    for (const saved of savedAppointments) {
      const patient = patientById(saved.patientId);
      const doctor = doctors.find((item) => item.id === saved.doctorId);
      const validDate = typeof saved.key === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(saved.key) &&
        localDateKey(dateFromKey(saved.key)) === saved.key;
      const validTime = Number.isInteger(saved.startMinutes) && saved.startMinutes >= 540 &&
        saved.startMinutes <= 930 && saved.startMinutes % 30 === 0;
      if (!patient || !doctor || !validDate || !validTime || typeof saved.type !== 'string') continue;
      if (appointments.some((appointment) => appointment.doctorId === doctor.id &&
        appointment.key === saved.key && appointment.startMinutes === saved.startMinutes)) continue;

      const time = new Date(2000, 0, 1, Math.floor(saved.startMinutes / 60), saved.startMinutes % 60)
        .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      restored.push({
        patientId: patient.id,
        name: patient.name,
        initials: patient.initials,
        type: saved.type,
        time,
        startMinutes: saved.startMinutes,
        duration: '30 min',
        doctorId: doctor.id,
        doctorName: doctor.name,
        date: dateFromKey(saved.key),
        key: saved.key,
        color: palette[patients.indexOf(patient) % palette.length],
        isUserBooked: true
      });
    }
    return restored;
  } catch (error) {
    console.error('Unable to load saved demo appointments.', error);
    showAppNotice('Saved appointments could not be loaded. Existing demo schedules are still available.', 'warning');
    return [];
  }
}

function saveAppointments() {
  const userAppointments = appointments.filter((appointment) => appointment.isUserBooked).map((appointment) => ({
    patientId: appointment.patientId,
    doctorId: appointment.doctorId,
    key: appointment.key,
    startMinutes: appointment.startMinutes,
    type: appointment.type
  }));
  try {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(userAppointments));
    return true;
  } catch (error) {
    console.error('Unable to save demo appointments.', error);
    return false;
  }
}

function renderSelectedDaySummary() {
  const container = document.querySelector('#selected-day-summary');
  const matches = appointments
    .filter((appointment) => appointment.key === localDateKey(selectedDate))
    .filter((appointment) => calendarDoctorId === 'all' || appointment.doctorId === calendarDoctorId);
  const label = selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
  const doctorLabel = calendarDoctorId === 'all' ? 'all doctors' : doctors.find((doctor) => doctor.id === calendarDoctorId).name;
  container.innerHTML = `<strong>${matches.length} appointment${matches.length === 1 ? '' : 's'}</strong> for ${label} · ${doctorLabel}` +
    (matches.length ? `<ul>${matches.map((appointment) => `<li><span>${appointment.time} · ${appointment.name}</span><small>${appointment.doctorName}</small></li>`).join('')}</ul>` : '<p>No appointments for this selection.</p>');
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
  const appointmentDates = new Set(appointments
    .filter((appointment) => calendarDoctorId === 'all' || appointment.doctorId === calendarDoctorId)
    .map((appointment) => appointment.key));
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
  renderSelectedDaySummary();
}

function renderPatients(searchTerm = document.querySelector('#patient-search').value) {
  const rows = document.querySelector('#patient-rows');
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const selectedStatus = document.querySelector('#patient-status-filter').value;
  const matchingPatients = patients.filter((patient) =>
    `${patient.name} ${patient.id} ${patient.status} ${patient.concern} ${patient.conditions.join(' ')}`.toLowerCase().includes(normalizedSearch) &&
    (selectedStatus === 'all' || patient.status === selectedStatus)
  );

  rows.innerHTML = matchingPatients.map((patient) => `
    <tr class="patient-row" data-patient-id="${patient.id}">
      <td><button class="patient-open-button" type="button" data-patient-id="${patient.id}"><span class="table-person"><span class="patient-avatar ${patient.color}">${patient.initials}</span>${patient.name}</span></button></td>
      <td class="patient-id">${patient.id}</td>
      <td>${patient.visit}</td>
      <td><span class="status-pill ${patient.status === 'Follow-up' ? 'follow-up' : patient.status === 'Monitoring' ? 'monitoring' : ''}">${patient.status}</span></td>
      <td>${patient.concern}</td>
      <td><button class="row-action" type="button" data-patient-id="${patient.id}" aria-label="View records for ${patient.name}">View records →</button></td>
    </tr>`).join('');

  document.querySelector('#empty-search').hidden = matchingPatients.length > 0;
}

function showContentView(viewId) {
  const viewIds = ['overview', 'patient-record-view', 'doctor-directory-view', 'doctor-detail-view', 'medical-records-view'];
  viewIds.forEach((id) => {
    document.querySelector(`#${id}`).hidden = id !== viewId;
  });
  if (viewId !== 'patient-record-view') selectedPatientId = null;
}

function setActiveNavigation(navId) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.id === navId);
  });
}

function showPatientRecord(patientId) {
  const patient = patientById(patientId);
  if (!patient) return;
  const activeView = ['overview', 'doctor-directory-view', 'doctor-detail-view', 'medical-records-view']
    .find((viewId) => !document.querySelector(`#${viewId}`).hidden);
  if (activeView) returnViewId = activeView;
  selectedPatientId = patientId;
  const history = [...patient.history].sort((a, b) => b.date.localeCompare(a.date));
  const previousViewLabel = returnViewId === 'doctor-detail-view' ? '← Back to doctor' :
    returnViewId === 'medical-records-view' ? '← Back to medical records' :
      returnViewId === 'doctor-directory-view' ? '← Back to doctors' : '← Back to dashboard';
  document.querySelector('#back-to-dashboard').textContent = previousViewLabel;
  document.querySelector('#patient-record-content').innerHTML = `
    <div class="record-header">
      <span class="patient-avatar ${patient.color}">${patient.initials}</span>
      <div><span class="eyebrow">FICTIONAL DEMO PATIENT · ${patient.id}</span><h1 id="record-heading">${patient.name}</h1><p>${patient.age} years · ${patient.gender} · ${patient.phone}</p></div>
      <button class="button button-primary record-book-button" type="button" id="book-for-patient">＋ Book appointment</button>
    </div>
    <div class="record-summary-grid">
      <article class="panel"><h2>Health overview</h2><h3>Conditions</h3><p>${patient.conditions.join(', ')}</p><h3>Allergies</h3><p>${patient.allergies.join(', ')}</p><h3>Medications</h3><p>${patient.medications.join(', ')}</p><h3>Care team</h3><p>${[...new Set(history.map((record) => record.doctor))].join(', ')}</p></article>
      <article class="panel"><h2>Upcoming appointments</h2><div class="record-upcoming">${appointments.filter((appointment) => appointment.patientId === patient.id && appointment.date >= new Date(new Date().setHours(0, 0, 0, 0))).map((appointment) => `<p><strong>${appointment.date.toLocaleDateString(undefined, { dateStyle: 'medium' })} · ${appointment.time}</strong><span>${appointment.doctorName} · ${appointment.type}</span></p>`).join('') || '<p>No upcoming appointments.</p>'}</div></article>
    </div>
    <section class="panel medical-history"><h2>Medical records · ${history.length} visits</h2>${history.map((record) => `<article class="history-entry"><div><strong>${record.title}</strong><span>${dateFromKey(record.date).toLocaleDateString(undefined, { dateStyle: 'medium' })} · ${record.doctor}</span></div><p>${record.notes}</p><small>${record.vitals}</small></article>`).join('')}</section>
    <p class="prototype-disclaimer">Fictional sample data for demonstration only. Not a real medical record or medical advice.</p>`;
  showContentView('patient-record-view');
  document.querySelector('#book-for-patient').addEventListener('click', () => openAppointmentDialog(patient.id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showDashboardContent(navId = 'overview-nav') {
  showContentView('overview');
  setActiveNavigation(navId);
}

function renderDoctorDirectory() {
  document.querySelector('#doctor-card-grid').innerHTML = doctors.map((doctor) => {
    const patientCount = patients.filter((patient) => patient.history.some((record) => record.doctor === doctor.name)).length;
    const initials = doctor.name.split(' ').slice(-2).map((part) => part[0]).join('');
    return `<article class="doctor-card" data-doctor-id="${doctor.id}">
      <span class="doctor-avatar">${initials}</span>
      <div class="doctor-card-copy"><h2><button class="doctor-name-button" type="button" data-doctor-id="${doctor.id}">${doctor.name}</button></h2><p>${doctor.specialty}</p><small>${patientCount} past patients</small></div>
      <button class="button button-secondary" type="button" data-doctor-id="${doctor.id}">View schedule →</button>
    </article>`;
  }).join('');
}

function showDoctorDirectory() {
  showContentView('doctor-directory-view');
  setActiveNavigation('doctors-nav');
  renderDoctorDirectory();
}

function showDoctorDetail(doctorId) {
  selectedDoctorId = doctorId;
  selectedDoctorDate = localDateKey(new Date());
  showContentView('doctor-detail-view');
  setActiveNavigation('doctors-nav');
  renderDoctorDetail();
}

function renderDoctorDetail() {
  const doctor = doctors.find((item) => item.id === selectedDoctorId);
  if (!doctor) return;
  const initials = doctor.name.split(' ').slice(-2).map((part) => part[0]).join('');
  document.querySelector('#doctor-detail-content').innerHTML = `
    <header class="doctor-profile-header">
      <span class="doctor-avatar doctor-avatar-large">${initials}</span>
      <div><span class="eyebrow">${doctor.specialty.toUpperCase()}</span><h1 id="doctor-detail-heading">${doctor.name}</h1><p>${doctor.focus} · ${doctor.availability}</p></div>
      <button class="button button-primary" type="button" id="book-with-doctor">＋ Book with doctor</button>
    </header>
    <div class="doctor-detail-grid">
      <section class="panel">
        <div class="panel-heading"><div><h2>Daily schedule</h2><p>Select a date to view this doctor's appointments.</p></div></div>
        <label class="doctor-date-label" for="doctor-schedule-date">Appointment date</label>
        <input id="doctor-schedule-date" class="doctor-date-input" type="date" value="${selectedDoctorDate}" />
        <div id="doctor-day-schedule"></div>
      </section>
      <section class="panel">
        <div class="panel-heading"><div><h2>Past patients</h2><p>Patients seen by ${doctor.name} in their sample medical history.</p></div></div>
        <div id="doctor-past-patients"></div>
      </section>
    </div>`;
  document.querySelector('#doctor-schedule-date').addEventListener('change', (event) => {
    selectedDoctorDate = event.target.value;
    renderDoctorDay();
  });
  document.querySelector('#book-with-doctor').addEventListener('click', () => openAppointmentDialog(null, doctor.id, selectedDoctorDate));
  renderDoctorDay();
}

function renderDoctorDay() {
  const doctor = doctors.find((item) => item.id === selectedDoctorId);
  if (!doctor) return;
  const hasSelectedDate = /^\d{4}-\d{2}-\d{2}$/.test(selectedDoctorDate);
  const dailyAppointments = hasSelectedDate ? appointments
    .filter((appointment) => appointment.doctorId === doctor.id && appointment.key === selectedDoctorDate)
    .sort((a, b) => a.startMinutes - b.startMinutes) : [];
  const selectedDateLabel = hasSelectedDate
    ? dateFromKey(selectedDoctorDate).toLocaleDateString(undefined, { dateStyle: 'medium' })
    : 'select a date';
  document.querySelector('#doctor-day-schedule').innerHTML = `
    <h3 class="schedule-count">${dailyAppointments.length} appointment${dailyAppointments.length === 1 ? '' : 's'} · ${selectedDateLabel}</h3>
    ${dailyAppointments.length ? `<ul class="doctor-schedule-list">${dailyAppointments.map((appointment) => `<li><div><strong>${appointment.time} · ${appointment.name}</strong><span>${appointment.type}</span></div><button class="row-action" type="button" data-patient-id="${appointment.patientId}">View patient</button></li>`).join('')}</ul>` : '<p class="empty-search">No appointments for this doctor on this date.</p>'}`;

  const pastPatients = patients.flatMap((patient) => {
    const records = patient.history
      .filter((record) => record.doctor === doctor.name && record.date <= localDateKey(new Date()))
      .sort((a, b) => b.date.localeCompare(a.date));
    return records.length ? [{ patient, latestRecord: records[0], visitCount: records.length }] : [];
  }).sort((a, b) => b.latestRecord.date.localeCompare(a.latestRecord.date));
  document.querySelector('#doctor-past-patients').innerHTML = pastPatients.length
    ? `<ul class="doctor-patient-list">${pastPatients.map(({ patient, latestRecord, visitCount }) => `<li><div><strong>${patient.name}</strong><span>${latestRecord.title} · ${dateFromKey(latestRecord.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span><small>${visitCount} visit${visitCount === 1 ? '' : 's'} with this doctor</small></div><button class="row-action" type="button" data-patient-id="${patient.id}">View record</button></li>`).join('')}</ul>`
    : '<p class="empty-search">No past patients yet.</p>';
}

function showMedicalRecords() {
  showContentView('medical-records-view');
  setActiveNavigation('medical-records-nav');
  renderMedicalRecords();
}

function renderMedicalRecords() {
  const searchTerm = document.querySelector('#medical-record-search').value.trim().toLowerCase();
  const records = patients.flatMap((patient) => patient.history.map((record) => ({ patient, record })))
    .filter(({ patient, record }) => `${patient.name} ${patient.id} ${record.title} ${record.doctor} ${record.notes}`.toLowerCase().includes(searchTerm))
    .sort((a, b) => b.record.date.localeCompare(a.record.date));
  document.querySelector('#medical-record-rows').innerHTML = records.map(({ patient, record }) => `
    <tr>
      <td>${dateFromKey(record.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</td>
      <td><button class="patient-open-button" type="button" data-patient-id="${patient.id}">${patient.name}</button><small class="record-patient-id">${patient.id}</small></td>
      <td><strong>${record.title}</strong><small class="record-notes">${record.notes}</small></td>
      <td>${record.doctor}</td>
      <td><button class="row-action" type="button" data-patient-id="${patient.id}">Open chart →</button></td>
    </tr>`).join('');
  document.querySelector('#empty-record-search').hidden = records.length > 0;
}

function availableSlots(doctorId, dateKey) {
  const booked = new Set(appointments.filter((appointment) => appointment.doctorId === doctorId && appointment.key === dateKey).map((appointment) => appointment.startMinutes));
  const slots = [];
  for (let hour = 9; hour < 16; hour += 1) {
    for (const minute of [0, 30]) {
      const time = new Date(2000, 0, 1, hour, minute).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const startMinutes = hour * 60 + minute;
      if (!booked.has(startMinutes)) slots.push({ time, startMinutes });
    }
  }
  return slots;
}

function renderAvailableSlots() {
  const doctorId = document.querySelector('#appointment-doctor').value;
  const dateKey = document.querySelector('#appointment-date').value;
  const timeSelect = document.querySelector('#appointment-time');
  const slots = doctorId && dateKey ? availableSlots(doctorId, dateKey) : [];
  timeSelect.innerHTML = slots.length
    ? slots.map((slot) => `<option value="${slot.startMinutes}">${slot.time}</option>`).join('')
    : '<option value="">No slots available</option>';
  timeSelect.disabled = slots.length === 0;
  document.querySelector('#appointment-form-error').hidden = true;
}

function openAppointmentDialog(patientId, doctorId, dateKey) {
  const dateInput = document.querySelector('#appointment-date');
  const todayKey = localDateKey(new Date());
  dateInput.min = todayKey;
  const requestedDate = dateKey || localDateKey(selectedDate);
  dateInput.value = requestedDate >= todayKey ? requestedDate : todayKey;
  if (patientId) document.querySelector('#appointment-patient').value = patientId;
  if (doctorId) document.querySelector('#appointment-doctor').value = doctorId;
  renderAvailableSlots();
  appointmentDialog.showModal();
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
  renderPatients('');
}

populateSelects();
document.querySelector('#total-patients').textContent = String(patients.length);
document.querySelector('#patient-count').textContent = String(patients.length);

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
  showDashboardContent();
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
document.querySelector('#calendar-doctor-filter').addEventListener('change', (event) => {
  calendarDoctorId = event.target.value;
  renderCalendar();
});
document.querySelector('#patient-search').addEventListener('input', () => renderPatients());
document.querySelector('#patient-status-filter').addEventListener('change', () => renderPatients());
document.querySelector('#overview-nav').addEventListener('click', (event) => {
  event.preventDefault();
  showDashboardContent();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.querySelector('#patients-nav').addEventListener('click', (event) => {
  event.preventDefault();
  showDashboardContent('patients-nav');
  document.querySelector('#patients').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelector('#appointments-nav').addEventListener('click', (event) => {
  event.preventDefault();
  showDashboardContent('appointments-nav');
  document.querySelector('#appointments').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelector('#patient-rows').addEventListener('click', (event) => {
  const recordControl = event.target.closest?.('button[data-patient-id]');
  const patientRow = event.target.closest?.('tr[data-patient-id]');
  const patientId = recordControl?.dataset.patientId || patientRow?.dataset.patientId;
  if (patientId) showPatientRecord(patientId);
});
document.querySelector('#medical-records-nav').addEventListener('click', (event) => {
  event.preventDefault();
  showMedicalRecords();
});
document.querySelector('#doctors-nav').addEventListener('click', (event) => {
  event.preventDefault();
  showDoctorDirectory();
});
document.querySelector('#doctor-card-grid').addEventListener('click', (event) => {
  const doctorButton = event.target.closest?.('[data-doctor-id]');
  if (doctorButton) showDoctorDetail(doctorButton.dataset.doctorId);
});
document.querySelector('#doctor-detail-content').addEventListener('click', (event) => {
  const patientButton = event.target.closest?.('[data-patient-id]');
  if (patientButton) showPatientRecord(patientButton.dataset.patientId);
});
document.querySelector('#medical-record-rows').addEventListener('click', (event) => {
  const patientButton = event.target.closest?.('[data-patient-id]');
  if (patientButton) showPatientRecord(patientButton.dataset.patientId);
});
document.querySelector('#medical-record-search').addEventListener('input', renderMedicalRecords);
document.querySelector('#new-appointment').addEventListener('click', () => openAppointmentDialog());
document.querySelector('#appointment-doctor').addEventListener('change', renderAvailableSlots);
document.querySelector('#appointment-date').addEventListener('change', renderAvailableSlots);
document.querySelector('#close-appointment-dialog').addEventListener('click', () => appointmentDialog.close());
document.querySelector('#cancel-appointment').addEventListener('click', () => appointmentDialog.close());
document.querySelector('#back-to-dashboard').addEventListener('click', () => showContentView(returnViewId));
document.querySelector('#back-to-doctors').addEventListener('click', showDoctorDirectory);
document.querySelector('#view-all').addEventListener('click', () => {
  document.querySelector('#calendar').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.querySelector('#appointment-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const patient = patientById(document.querySelector('#appointment-patient').value);
  const doctor = doctors.find((item) => item.id === document.querySelector('#appointment-doctor').value);
  const dateKey = document.querySelector('#appointment-date').value;
  const startMinutes = Number(document.querySelector('#appointment-time').value);
  const selectedSlot = doctor && dateKey ? availableSlots(doctor.id, dateKey).find((slot) => slot.startMinutes === startMinutes) : null;
  if (!patient || !doctor || !dateKey || !selectedSlot) {
    const error = document.querySelector('#appointment-form-error');
    error.textContent = 'That time is no longer available. Please choose another slot.';
    error.hidden = false;
    renderAvailableSlots();
    return;
  }
  const date = dateFromKey(dateKey);
  const newAppointment = {
    patientId: patient.id,
    name: patient.name,
    initials: patient.initials,
    type: document.querySelector('#appointment-type').value,
    time: selectedSlot.time,
    startMinutes: selectedSlot.startMinutes,
    duration: '30 min',
    doctorId: doctor.id,
    doctorName: doctor.name,
    date,
    key: dateKey,
    color: palette[patients.indexOf(patient) % palette.length],
    isUserBooked: true
  };
  appointments.push(newAppointment);
  const saved = saveAppointments();
  selectedDate = date;
  calendarMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  calendarDoctorId = doctor.id;
  document.querySelector('#calendar-doctor-filter').value = doctor.id;
  appointmentDialog.close();
  renderAppointments();
  renderCalendar();
  if (selectedDoctorId === doctor.id) {
    selectedDoctorDate = dateKey;
    renderDoctorDay();
  }
  if (selectedPatientId) showPatientRecord(selectedPatientId);
  const appointmentDate = date.toLocaleDateString(undefined, { dateStyle: 'medium' });
  showAppNotice(
    saved
      ? `Appointment booked: ${patient.name} with ${doctor.name} on ${appointmentDate} at ${selectedSlot.time}. The slot is now reserved.`
      : `Appointment booked for this session: ${patient.name} with ${doctor.name} on ${appointmentDate} at ${selectedSlot.time}. Browser storage was unavailable, so it may not remain after reload.`,
    saved ? 'success' : 'warning'
  );
});

appointments.push(...loadSavedAppointments());
