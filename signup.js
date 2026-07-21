// ======================================
// FITZONE SIGNUP SYSTEM
// ======================================

const signupForm = document.getElementById("signupForm");
const signupMsg = document.getElementById("signupMsg");

signupForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Empty Check
    if(name === "" || email === "" || password === "" || confirmPassword === ""){

        signupMsg.style.color = "#ff5555";
        signupMsg.innerHTML = "❌ Please fill all fields.";
        return;
    }

    // Password Match
    if(password !== confirmPassword){

        signupMsg.style.color = "#ff5555";
        signupMsg.innerHTML = "❌ Passwords do not match.";
        return;
    }

    // Check Existing User
    const savedEmail = localStorage.getItem("gymEmail");

    if(savedEmail === email){

        signupMsg.style.color = "#ff5555";
        signupMsg.innerHTML = "❌ Account already exists.";
        return;
    }

    // Save User
    localStorage.setItem("gymName", name);
    localStorage.setItem("gymEmail", email);
    localStorage.setItem("gymPassword", password);

    signupMsg.style.color = "#00ff99";
    signupMsg.innerHTML = "✅ Account Created Successfully! Redirecting...";

    // Redirect
    setTimeout(function(){

        window.location.href = "login.html";

    },2000);

});