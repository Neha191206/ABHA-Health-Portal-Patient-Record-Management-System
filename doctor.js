const API = "http://localhost:5000/api";

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const doctorId = params.get('id');

  if (!doctorId) {
    alert("❌ Doctor ID not found");
    window.location = "home.html";
    return;
  }

  loadDoctorDetails(doctorId);
});

async function loadDoctorDetails(doctorId) {
  try {
    const res = await fetch(`${API}/doctors/${doctorId}`);
    const doctor = await res.json();

    if (!doctor || doctor.error) {
      alert("❌ Doctor not found");
      window.location = "home.html";
      return;
    }

    document.getElementById("doctorId").textContent = doctor.doctor_id;
    document.getElementById("doctorName").textContent = "Dr. " + doctor.name;
    document.getElementById("doctorAge").textContent = doctor.age + " years";
    document.getElementById("doctorGender").textContent = doctor.gender;
    document.getElementById("doctorSpecialization").textContent = doctor.specialization;
    document.getElementById("doctorEmail").textContent = doctor.email || "-";
    document.getElementById("doctorPhone").textContent = doctor.phone || "-";

  } catch (err) {
    console.error("Error loading doctor details:", err);
    alert("❌ Error loading doctor information");
  }
}

function goBack() {
  window.location = "home.html";
}

function logout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("user");
    window.location = "index.html";
  }
}