const API = "http://localhost:5000/api";
let qrScanner = null;

document.addEventListener('DOMContentLoaded', () => {
  // Show login form by default
  toggle('login');
  startScanner();
});

function toggle(type) {
  const loginForm = document.getElementById("login");
  const signupForm = document.getElementById("signup");

  if (type === "login") {
    loginForm.style.display = "block";
    loginForm.classList.add("active");
    signupForm.style.display = "none";
    signupForm.classList.remove("active");
  } else {
    signupForm.style.display = "block";
    signupForm.classList.add("active");
    loginForm.style.display = "none";
    loginForm.classList.remove("active");
  }
}

// SIGNUP
async function signup() {
  try {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const aadhaar = document.getElementById("aadhaar").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !mobile || !aadhaar || !password) {
      alert("❌ Please fill all fields");
      return;
    }

    const res = await fetch(API + "/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        mobile: mobile,
        aadhaar: aadhaar,
        password: password
      })
    });

    const data = await res.json();

    if (res.status !== 200) {
      alert("❌ " + (data.error || "Signup failed"));
      return;
    }

    alert("✅ Registered Successfully! Please login now.");
    
    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("aadhaar").value = "";
    document.getElementById("password").value = "";

    toggle("login");

  } catch (err) {
    console.error(err);
    alert("❌ Server error. Please try again.");
  }
}

// LOGIN
async function login() {
  try {
    const aadhaar = document.getElementById("loginAadhaar").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!aadhaar || !password) {
      alert("❌ Please enter Aadhaar and Password");
      return;
    }

    const res = await fetch(API + "/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        aadhaar: aadhaar,
        password: password
      })
    });

    const data = await res.json();

    if (res.status !== 200) {
      alert("❌ " + (data.error || "Login failed"));
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));
    alert("✅ Login Successful!");
    window.location = "home.html";

  } catch (err) {
    console.error(err);
    alert("❌ Server error. Please try again.");
  }
}

// QR SCANNER
function startScanner() {
  try {
    const reader = document.getElementById("reader");
    if (!reader) return;

    qrScanner = new Html5Qrcode("reader");

    qrScanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      async (decodedText) => {
        // Fill Aadhaar field
        document.getElementById("loginAadhaar").value = decodedText;
        // Auto-fill password for demo users
        document.getElementById("loginPassword").value = "1234";

        console.log("QR Code scanned:", decodedText);

        // Show scanning success feedback
        const readerElement = document.getElementById("reader");
        readerElement.style.border = "3px solid #4caf50";
        readerElement.style.boxShadow = "0 0 20px rgba(76, 175, 80, 0.5)";
        readerElement.classList.add("success");

        // Auto-login after successful scan
        setTimeout(async () => {
          try {
            const res = await fetch(API + "/auth/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                aadhaar: decodedText,
                password: "1234"
              })
            });

            const data = await res.json();

            if (res.status === 200) {
              localStorage.setItem("user", JSON.stringify(data));
              console.log("✅ Auto-login successful for:", decodedText);
              window.location = "home.html";
            } else {
              // Reset border if login failed
              readerElement.style.border = "2px solid #e0e0e0";
              readerElement.style.boxShadow = "none";
              readerElement.classList.remove("success");
              alert("❌ " + (data.error || "Auto-login failed. Please try manual login."));
            }
          } catch (err) {
            console.error("Auto-login error:", err);
            readerElement.style.border = "2px solid #e0e0e0";
            readerElement.style.boxShadow = "none";
            readerElement.classList.remove("success");
            alert("❌ Server error during auto-login. Please try manual login.");
          }
        }, 1000); // 1 second delay to show success feedback

      },
      (errorMessage) => {
        // QR code scanning errors are common, ignore them
      }
    ).catch(err => {
      console.log("Scanner setup note:", err);
    });
  } catch (err) {
    console.log("QR Scanner not available:", err);
  }
}