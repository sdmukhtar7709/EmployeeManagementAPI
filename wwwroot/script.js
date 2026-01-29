// Very simple JS: fetch employees and show them as cards.
// Endpoint: GET /api/employees

const staffGrid = document.getElementById('staffGrid');
const statusEl = document.getElementById('status');

const totalStaffEl = document.getElementById('totalStaff');
const departmentCountEl = document.getElementById('departmentCount');
const avgSalaryEl = document.getElementById('avgSalary');

const refreshBtn = document.getElementById('refreshBtn');
const bookBtn = document.getElementById('bookBtn');
const bookMessage = document.getElementById('bookMessage');

function setStatus(text) {
  statusEl.textContent = text;
}

function clearStaff() {
  staffGrid.innerHTML = '';
}

function createEmployeeCard(employee) {
  const card = document.createElement('article');
  card.className = 'employee-card';

  const name = document.createElement('h3');
  name.className = 'employee-name';
  name.textContent = employee.name || 'Unnamed employee';

  const meta = document.createElement('p');
  meta.className = 'employee-meta';

  const department = employee.department || '-';
  const salary = typeof employee.salary === 'number' ? employee.salary : null;

  meta.innerHTML =
    '<strong>Department:</strong> ' +
    department +
    '<br />' +
    '<strong>Salary:</strong> ' +
    (salary === null ? '-' : '₹' + salary.toLocaleString());

  const badge = document.createElement('div');
  badge.className = 'badge';
  badge.textContent = 'ID: ' + (employee.id ?? '-');

  card.appendChild(name);
  card.appendChild(meta);
  card.appendChild(badge);

  return card;
}

function updateSummary(employees) {
  totalStaffEl.textContent = employees.length;

  const departments = employees
    .map((e) => (e.department || '').trim())
    .filter((d) => d.length > 0);

  const uniqueDepartments = new Set(departments);
  departmentCountEl.textContent = uniqueDepartments.size;

  const salaries = employees
    .map((e) => e.salary)
    .filter((s) => typeof s === 'number');

  if (salaries.length === 0) {
    avgSalaryEl.textContent = '-';
    return;
  }

  const total = salaries.reduce((sum, s) => sum + s, 0);
  const avg = total / salaries.length;
  avgSalaryEl.textContent = '₹' + Math.round(avg).toLocaleString();
}

async function loadEmployees() {
  setStatus('Loading staff…');
  clearStaff();

  try {
    const response = await fetch('/api/employees');
    if (!response.ok) {
      setStatus('Could not load staff (HTTP ' + response.status + ').');
      return;
    }

    const employees = await response.json();

    if (!Array.isArray(employees) || employees.length === 0) {
      updateSummary([]);
      setStatus('No staff returned from the API.');
      return;
    }

    updateSummary(employees);

    employees.forEach((emp) => {
      staffGrid.appendChild(createEmployeeCard(emp));
    });

    setStatus('Loaded ' + employees.length + ' staff member(s).');
  } catch (err) {
    setStatus('Error: could not reach /api/employees.');
  }
}

refreshBtn.addEventListener('click', loadEmployees);
bookBtn.addEventListener('click', () => {
  bookMessage.textContent = 'Booked! (demo only — no backend)';
});

// Load on first page visit
loadEmployees();
