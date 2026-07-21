// ======================================
// FITZONE DASHBOARD
// ======================================

// Get User Data
const userName = localStorage.getItem("gymName");
const userEmail = localStorage.getItem("gymEmail");
const memberData = JSON.parse(localStorage.getItem("fitzoneMember"));

// ===============================
// LOGIN CHECK
// ===============================

if (!userEmail) {

    alert("Please login first!");

    window.location.href = "login.html";

}

// ===============================
// SHOW USER INFO
// ===============================

document.getElementById("userName").textContent = userName || "Member";

document.getElementById("userEmail").textContent = userEmail || "No Email";

// Membership Plan
if (memberData && memberData.plan) {

    document.getElementById("plan").textContent = memberData.plan;

} else {

    document.getElementById("plan").textContent = "Not Selected";

}

// ===============================
// LOGOUT
// ===============================

document.getElementById("logoutBtn").addEventListener("click", function () {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("rememberUser");

        alert("Logged out successfully!");

        window.location.href = "login.html";

    }

});