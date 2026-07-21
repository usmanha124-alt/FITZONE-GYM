const form = document.getElementById("forgotForm");
const msg = document.getElementById("forgotMsg");

form.addEventListener("submit", function(e){

e.preventDefault();

const email = document.getElementById("email").value.trim();

const newPassword = document.getElementById("newPassword").value;

const confirmPassword = document.getElementById("confirmPassword").value;

const savedEmail = localStorage.getItem("gymEmail");

if(email !== savedEmail){

msg.style.color="red";

msg.innerHTML="❌ Email not found.";

return;

}

if(newPassword !== confirmPassword){

msg.style.color="red";

msg.innerHTML="❌ Passwords do not match.";

return;

}

localStorage.setItem("gymPassword",newPassword);

msg.style.color="#00ff99";

msg.innerHTML="✅ Password Updated Successfully!";

setTimeout(()=>{

window.location.href="login.html";

},2000);

});