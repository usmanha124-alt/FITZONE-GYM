// ==========================================
// FITZONE ADMIN PANEL
// ==========================================

// Elements
const totalUsers = document.getElementById("totalUsers");
const totalMembers = document.getElementById("totalMembers");
const totalPayments = document.getElementById("totalPayments");
const totalMessages = document.getElementById("totalMessages");
const userTable = document.getElementById("userTable");
const logoutBtn = document.getElementById("logoutBtn");

// ==========================================
// USER
// ==========================================

const userName = localStorage.getItem("gymName");
const userEmail = localStorage.getItem("gymEmail");

if(userName && userEmail){

    totalUsers.innerHTML = "1";

    userTable.innerHTML = `
        <tr>
            <td>${userName}</td>
            <td>${userEmail}</td>
        </tr>
    `;

}else{

    totalUsers.innerHTML = "0";

    userTable.innerHTML = `
        <tr>
            <td colspan="2">No Users Found</td>
        </tr>
    `;

}

// ==========================================
// MEMBERSHIP
// ==========================================

const member = JSON.parse(localStorage.getItem("fitzoneMember"));

if(member){

    totalMembers.innerHTML = "1";

}else{

    totalMembers.innerHTML = "0";

}

// ==========================================
// PAYMENT
// ==========================================

const payment = JSON.parse(localStorage.getItem("paymentData"));

if(payment){

    totalPayments.innerHTML = "1";

}else{

    totalPayments.innerHTML = "0";

}

// ==========================================
// CONTACT MESSAGE
// ==========================================

const messages = JSON.parse(localStorage.getItem("messages")) || [];

totalMessages.innerHTML = messages.length;

// ==========================================
// LOGOUT
// ==========================================

logoutBtn.addEventListener("click", function(){

    if(confirm("Logout Admin?")){

        window.location.href = "login.html";

    }

});