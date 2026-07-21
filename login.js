// ======================================
// FITZONE LOGIN SYSTEM
// ======================================

// Show / Hide Password

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.innerHTML = "🙈";

    } else {

        password.type = "password";
        togglePassword.innerHTML = "👁️";

    }

});


// ======================================
// LOGIN
// ======================================

const form = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const passwordValue = document.getElementById("password").value.trim();
    const remember = document.getElementById("remember").checked;

    // Demo Account
    const savedEmail = localStorage.getItem("gymEmail") || "admin@gmail.com";
    const savedPassword = localStorage.getItem("gymPassword") || "123456";

    if(email === savedEmail && passwordValue === savedPassword){

        loginMsg.style.color = "#00ff99";
        loginMsg.innerHTML = "✅ Login Successful...";

        if(remember){

            localStorage.setItem("rememberUser", email);

        }else{

            localStorage.removeItem("rememberUser");

        }

        setTimeout(function(){

            window.location.href = "dashboard.html";

        },1500);

    }else{

        loginMsg.style.color = "#ff5555";
        loginMsg.innerHTML = "❌ Invalid Email or Password";

    }

});


// ======================================
// REMEMBER USER
// ======================================

window.onload = function(){

    const remembered = localStorage.getItem("rememberUser");

    if(remembered){

        document.getElementById("email").value = remembered;
        document.getElementById("remember").checked = true;

    }

}