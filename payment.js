// ======================================
// FITZONE PAYMENT SYSTEM
// ======================================

const paymentForm = document.getElementById("paymentForm");
const paymentMsg = document.getElementById("paymentMsg");

paymentForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const cardName = document.querySelector("input[placeholder='Card Holder Name']").value.trim();
    const cardNumber = document.querySelector("input[placeholder='Card Number']").value.trim();
    const expiry = document.querySelector("input[placeholder='MM/YY']").value.trim();
    const cvv = document.querySelector("input[placeholder='CVV']").value.trim();
    const method = document.getElementById("method").value;

    // Validation
    if(cardName === "" || cardNumber === "" || expiry === "" || cvv === ""){

        paymentMsg.style.color = "#ff5555";
        paymentMsg.innerHTML = "❌ Please fill all fields.";
        return;

    }

    if(cardNumber.length !== 16){

        paymentMsg.style.color = "#ff5555";
        paymentMsg.innerHTML = "❌ Card Number must be 16 digits.";
        return;

    }

    if(cvv.length !== 3){

        paymentMsg.style.color = "#ff5555";
        paymentMsg.innerHTML = "❌ CVV must be 3 digits.";
        return;

    }

    // Transaction ID
    const transactionID = "FIT-" + Math.floor(Math.random() * 100000000);

    // Save Payment
    const paymentData = {

        holder: cardName,
        method: method,
        transaction: transactionID,
        date: new Date().toLocaleString()

    };

    localStorage.setItem("paymentData", JSON.stringify(paymentData));

    paymentMsg.style.color = "#00ff99";
    paymentMsg.innerHTML =
        "✅ Payment Successful<br>Transaction ID: <b>" + transactionID + "</b>";

    setTimeout(function(){

        window.location.href = "thankyou.html";

    },2500);

});