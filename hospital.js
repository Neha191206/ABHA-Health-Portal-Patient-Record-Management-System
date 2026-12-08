const API = "http://localhost:5000/api";

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const hospitalId = params.get('id');

  if (!hospitalId) {
    alert("❌ Hospital ID not found");
    window.location = "home.html";
    return;
  }

  loadHospitalDetails(hospitalId);
});

async function loadHospitalDetails(hospitalId) {
  try {
    const res = await fetch(`${API}/hospitals/${hospitalId}`);
    const hospital = await res.json();

    if (!hospital || hospital.error) {
      alert("❌ Hospital not found");
      window.location = "home.html";
      return;
    }

    document.getElementById("hospitalId").textContent = hospital.hospital_id;
    document.getElementById("hospitalName").textContent = hospital.name;
    document.getElementById("hospitalLocation").textContent = hospital.location;
    document.getElementById("hospitalCity").textContent = hospital.city;
    document.getElementById("hospitalEmail").textContent = hospital.email || "-";
    document.getElementById("hospitalPhone").textContent = hospital.phone || "-";

  } catch (err) {
    console.error("Error loading hospital details:", err);
    alert("❌ Error loading hospital information");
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