const API = "http://localhost:5000/api";
let allRecords = [];

document.addEventListener('DOMContentLoaded', () => {
  loadPatientInfo();
  loadRecords();

  // Check if ABHA is linked and show warning
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    window.location = "index.html";
    return;
  }

  if (!user.abha_linked) {
    showAlert("⚠️ Aadhaar not linked to ABHA. Please update your profile.", "warning");
  }
});

// Load Patient Information
async function loadPatientInfo() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      window.location = "index.html";
      return;
    }

    document.getElementById("patientName").textContent = user.full_name || "-";
    document.getElementById("patientAadhaar").textContent = formatAadhaar(user.aadhaar_number);
    document.getElementById("patientEmail").textContent = user.email || "-";
    document.getElementById("patientMobile").textContent = user.mobile || "-";
    document.getElementById("patientABHA").innerHTML = 
      `<span style="color: ${user.abha_linked ? '#28a745' : '#ff6b6b'}">${user.abha_linked ? '✓ Linked' : '✗ Not Linked'}</span>`;

  } catch (err) {
    console.error("Error loading patient info:", err);
  }
}

// Load Medical Records
async function loadRecords() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      window.location = "index.html";
      return;
    }

    const res = await fetch(`${API}/records/${user.user_id}`);
    const data = await res.json();

    allRecords = data || [];
    populateMonthFilter(allRecords);

    if (allRecords.length === 0) {
      document.getElementById("recordsBody").innerHTML = 
        `<tr><td colspan="8" class="no-data">No medical records found</td></tr>`;
      return;
    }

    displayRecords(allRecords);
  } catch (err) {
    console.error("Error loading records:", err);
    document.getElementById("recordsBody").innerHTML = 
      `<tr><td colspan="8" class="no-data">Error loading records</td></tr>`;
  }
}

// Display Records in Table
function displayRecords(records) {
  const tbody = document.getElementById("recordsBody");
  tbody.innerHTML = "";

  if (records.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="no-data">No records match your filter</td></tr>`;
    return;
  }

  records.forEach(record => {
    const row = `
      <tr>
        <td>${record.record_id}</td>
        <td>${record.full_name || '-'}</td>
        <td>
          <button class="link-btn" onclick="goToDoctor(${record.doctor_id})">
            ${record.doctor_name}
          </button>
        </td>
        <td>
          <button class="link-btn" onclick="goToHospital(${record.hospital_id})">
            ${record.hospital_name}
          </button>
        </td>
        <td>
          <button class="link-btn" onclick="goToDisease(${record.disease_id})">
            ${record.disease_name}
          </button>
        </td>
        <td>${record.icd_code}</td>
        <td>${formatDate(record.checkup_date)}</td>
        <td class="prescription-cell" title="${record.prescription}">${truncate(record.prescription, 25)}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// Filter Records by Date
function filterRecords() {
  const filter = document.getElementById("recordsFilter").value;

  if (!filter) {
    displayRecords(allRecords);
    return;
  }

  const filtered = allRecords.filter(record => 
    record.checkup_date && record.checkup_date.startsWith(filter)
  );

  displayRecords(filtered);
}

// Populate month filter options from record dates
function populateMonthFilter(records) {
  const filterSelect = document.getElementById("recordsFilter");
  const selectedValue = filterSelect.value;

  const monthMap = new Map();
  records.forEach(record => {
    if (!record.checkup_date) return;
    const monthKey = record.checkup_date.slice(0, 7);
    if (!monthMap.has(monthKey)) {
      const [year, month] = monthKey.split('-');
      const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      const monthLabel = `${monthNames[Number(month) - 1]} ${year}`;
      monthMap.set(monthKey, monthLabel);
    }
  });

  const sortedKeys = Array.from(monthMap.keys()).sort();

  filterSelect.innerHTML = '<option value="">All Records</option>';
  sortedKeys.forEach(key => {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = monthMap.get(key);
    filterSelect.appendChild(option);
  });

  if (selectedValue && Array.from(filterSelect.options).some(opt => opt.value === selectedValue)) {
    filterSelect.value = selectedValue;
  }
}

// Navigation Functions
function goToDoctor(doctorId) {
  window.location = `doctor.html?id=${doctorId}`;
}

function goToHospital(hospitalId) {
  window.location = `hospital.html?id=${hospitalId}`;
}

function goToDisease(diseaseId) {
  window.location = `disease.html?id=${diseaseId}`;
}

// Helper Functions
function formatAadhaar(aadhaar) {
  if (!aadhaar) return "-";
  return aadhaar.slice(0, 4) + " **** **** " + aadhaar.slice(-4);
}

function formatDate(dateString) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN');
}

function truncate(text, length) {
  if (!text) return "-";
  return text.length > length ? text.substring(0, length) + "..." : text;
}

function showAlert(message, type) {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  
  const patientCard = document.querySelector('.patient-card');
  patientCard.parentNode.insertBefore(alertDiv, patientCard);

  setTimeout(() => alertDiv.remove(), 5000);
}

// Logout Function
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("user");
    window.location = "index.html";
  }
}
