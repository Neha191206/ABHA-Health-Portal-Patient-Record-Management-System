const API = "http://localhost:5000/api";

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const diseaseId = params.get('id');

  if (!diseaseId) {
    alert("❌ Disease ID not found");
    window.location = "home.html";
    return;
  }

  loadDiseaseDetails(diseaseId);
});

async function loadDiseaseDetails(diseaseId) {
  try {
    const res = await fetch(`${API}/diseases/${diseaseId}`);
    const disease = await res.json();

    if (!disease || disease.error) {
      alert("❌ Disease not found");
      window.location = "home.html";
      return;
    }

    document.getElementById("diseaseName").textContent = disease.name;
    document.getElementById("diseaseICD").textContent = disease.icd_code;
    document.getElementById("diseaseDescription").textContent = disease.description || "-";
    document.getElementById("diseaseTreatment").textContent = disease.treatment || "-";
    document.getElementById("diseasePrevention").textContent = disease.prevention || "-";

  } catch (err) {
    console.error("Error loading disease details:", err);
    alert("❌ Error loading disease information");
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