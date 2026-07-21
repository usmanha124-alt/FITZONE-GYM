// ===============================
// JOIN FORM
// ===============================

const form = document.getElementById("joinForm");
const message = document.getElementById("successMsg");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const plan = document.getElementById("plan").value;

    if(name === "" || email === "" || phone === ""){

        message.style.color = "#ff5555";
        message.innerHTML = "❌ Please fill all fields.";
        return;

    }

    const member = {
        name: name,
        email: email,
        phone: phone,
        plan: plan,
        joinedAt: new Date().toLocaleString()
    };

    // Save in LocalStorage
    localStorage.setItem("fitzoneMember", JSON.stringify(member));

    message.style.color = "#ffffff";
    message.innerHTML = "✅ Membership registered successfully! Redirecting...";

    // Redirect after 2 seconds
    setTimeout(function(){

        window.location.href = "thankyou.html";

    },2000);

});