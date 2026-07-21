// ===============================
// HAMBURGER MENU
// ===============================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
// ===============================
// HERO SLIDER
// ===============================

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");

if (slides.length > 0) {

    let current = 0;

    slides.forEach((slide, index) => {

        const dot = document.createElement("span");
        dot.classList.add("dot");

        if(index === 0){
            dot.classList.add("active");
        }

        dot.onclick = () => {

            current = index;
            updateSlider();

        };

        dotsContainer.appendChild(dot);

    });

    const dots = document.querySelectorAll(".dot");

    function updateSlider(){

        slides.forEach(slide=>slide.classList.remove("active"));
        dots.forEach(dot=>dot.classList.remove("active"));

        slides[current].classList.add("active");
        dots[current].classList.add("active");

    }

    function nextSlide(){

        current++;

        if(current >= slides.length){
            current = 0;
        }

        updateSlider();

    }

    function prevSlide(){

        current--;

        if(current < 0){
            current = slides.length - 1;
        }

        updateSlider();

    }

    if(rightArrow) rightArrow.onclick = nextSlide;
    if(leftArrow) leftArrow.onclick = prevSlide;

    setInterval(nextSlide,5000);

}

// ===============================
// BACK TO TOP
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display="flex";

    }else{

        topBtn.style.display="none";

    }

});

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

}

}

// ===============================
// SCROLL REVEAL
// ===============================

const reveals=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

reveals.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

if(top<window.innerHeight-120){

sec.classList.add("show");

}

});

});

// ===============================
// ACTIVE NAV LINK
// ===============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".count");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 150;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter, 15);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});// =========================================
// BMI CALCULATOR
// =========================================

function calculateBMI(){

    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weight").value);

    const bmiValue = document.getElementById("bmiValue");
    const bmiStatus = document.getElementById("bmiStatus");
    const bmiTip = document.getElementById("bmiTip");
    const idealWeight = document.getElementById("idealWeight");
    const lastDate = document.getElementById("lastDate");

    // Validation
    if(isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0){

        alert("Please enter valid Height and Weight.");

        return;

    }

    // BMI Formula
    const h = height / 100;
    const bmi = weight / (h * h);

    bmiValue.innerHTML = bmi.toFixed(1);

    // ==========================
    // BMI STATUS
    // ==========================

    let status = "";
    let tip = "";

    if(bmi < 18.5){

        status = "Underweight";

        tip = "Increase healthy calories and follow a strength training routine.";

    }

    else if(bmi < 25){

        status = "Normal";

        tip = "Excellent! Maintain your current lifestyle and stay active.";

    }

    else if(bmi < 30){

        status = "Overweight";

        tip = "Start cardio exercises and reduce processed foods.";

    }

    else{

        status = "Obese";

        tip = "Consult a trainer or healthcare professional for a personalized fitness plan.";

    }

    bmiStatus.innerHTML = status;
    bmiTip.innerHTML = tip;

    // ==========================
    // IDEAL WEIGHT
    // ==========================

    const minWeight = (18.5 * h * h).toFixed(1);
    const maxWeight = (24.9 * h * h).toFixed(1);

    idealWeight.innerHTML = `${minWeight} kg - ${maxWeight} kg`;

    // ==========================
    // DATE & TIME
    // ==========================

    const now = new Date();

    lastDate.innerHTML = now.toLocaleString();

    // ==========================
    // SAVE RESULT
    // ==========================

    const bmiData = {

        height,

        weight,

        bmi : bmi.toFixed(1),

        status,

        date : now.toLocaleString()

    };

    localStorage.setItem("bmiData", JSON.stringify(bmiData));

    // ==========================
    // PROGRESS BAR
    // ==========================

    const progress = document.querySelector(".progress-fill");

    if(progress){

        let percent = (bmi / 40) * 100;

        if(percent > 100){

            percent = 100;

        }

        progress.style.width = percent + "%";

    }

}

// =========================================
// RESET
// =========================================

function resetBMI(){

    document.getElementById("height").value = "";

    document.getElementById("weight").value = "";

    document.getElementById("bmiValue").innerHTML = "0.0";

    document.getElementById("bmiStatus").innerHTML = "--";

    document.getElementById("bmiTip").innerHTML =
    "Enter your height and weight to calculate BMI.";

    document.getElementById("idealWeight").innerHTML = "--";

    document.getElementById("lastDate").innerHTML = "--";

    const progress = document.querySelector(".progress-fill");

    if(progress){

        progress.style.width = "0%";

    }

    localStorage.removeItem("bmiData");

}

// =========================================
// LOAD SAVED BMI
// =========================================

window.addEventListener("load", function(){

    const saved = JSON.parse(localStorage.getItem("bmiData"));

    if(saved){

        document.getElementById("height").value = saved.height;

        document.getElementById("weight").value = saved.weight;

        document.getElementById("bmiValue").innerHTML = saved.bmi;

        document.getElementById("bmiStatus").innerHTML = saved.status;

        document.getElementById("lastDate").innerHTML = saved.date;

    }

});
// =========================================
// CALORIES CALCULATOR
// =========================================

function calculateCalories(){

    const age = parseInt(document.getElementById("age").value);
    const height = parseFloat(document.getElementById("calHeight").value);
    const weight = parseFloat(document.getElementById("calWeight").value);
    const gender = document.getElementById("gender").value;
    const activity = parseFloat(document.getElementById("activity").value);

    const result = document.getElementById("caloriesResult");
    const tip = document.getElementById("calorieTip");

    const loss = document.getElementById("lossCalories");
    const maintain = document.getElementById("maintainCalories");
    const gain = document.getElementById("gainCalories");

    // ==========================
    // VALIDATION
    // ==========================

    if(
        age <= 0 ||
        height <= 0 ||
        weight <= 0 ||
        gender === "" ||
        isNaN(activity)
    ){

        alert("Please fill all fields correctly.");
        return;

    }

    // ==========================
    // BMR FORMULA
    // ==========================

    let bmr;

    if(gender === "male"){

        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;

    }else{

        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;

    }

    // ==========================
    // DAILY CALORIES
    // ==========================

    const dailyCalories = Math.round(bmr * activity);

    result.innerHTML = dailyCalories + " kcal";

    loss.innerHTML = (dailyCalories - 500) + " kcal";

    maintain.innerHTML = dailyCalories + " kcal";

    gain.innerHTML = (dailyCalories + 500) + " kcal";

    // ==========================
    // HEALTH TIP
    // ==========================

    let message = "";

    if(dailyCalories < 1800){

        message = "Focus on a balanced diet with enough protein and healthy fats.";

    }
    else if(dailyCalories < 2500){

        message = "Maintain your routine with regular workouts and balanced nutrition.";

    }
    else{

        message = "High calorie requirement. Ensure quality nutrition and consistent training.";

    }

    tip.innerHTML = message;

    // ==========================
    // SAVE
    // ==========================

    const calorieData = {

        age,
        height,
        weight,
        gender,
        activity,
        dailyCalories

    };

    localStorage.setItem(
        "calorieData",
        JSON.stringify(calorieData)
    );

}

// =========================================
// LOAD SAVED DATA
// =========================================

window.addEventListener("load", function(){

    const saved = JSON.parse(
        localStorage.getItem("calorieData")
    );

    if(saved){

        document.getElementById("age").value = saved.age;
        document.getElementById("calHeight").value = saved.height;
        document.getElementById("calWeight").value = saved.weight;
        document.getElementById("gender").value = saved.gender;
        document.getElementById("activity").value = saved.activity;

    }

});
// ===============================
// LOADER
// ===============================

window.addEventListener("load",function(){

const loader=document.getElementById("loader");

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},800);

});
// ================= FAQ =================

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if(answer.style.maxHeight){

            answer.style.maxHeight = null;

        }else{

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});
// ==========================================
// DIET PLANNER
// ==========================================

const dietPlans = {

    loss:{

        breakfast:"🥣 Oats, 2 Boiled Eggs & Green Tea",

        lunch:"🍗 Grilled Chicken, Brown Rice & Salad",

        snacks:"🍎 Apple & 10 Almonds",

        dinner:"🐟 Grilled Fish with Vegetables",

        water:"💧 3.5 Liters Daily",

        tip:"Avoid sugary drinks and eat in a calorie deficit."

    },

    gain:{

        breakfast:"🥞 Oats, Banana, Peanut Butter & Milk",

        lunch:"🍖 Chicken, Rice, Eggs & Yogurt",

        snacks:"🥜 Mixed Nuts & Protein Shake",

        dinner:"🥩 Beef/Chicken, Sweet Potato & Vegetables",

        water:"💧 4 Liters Daily",

        tip:"Increase protein intake and stay in a calorie surplus."

    },

    maintain:{

        breakfast:"🍳 Eggs, Toast & Fruits",

        lunch:"🍗 Chicken, Rice & Salad",

        snacks:"🍌 Banana & Nuts",

        dinner:"🐟 Fish with Brown Rice",

        water:"💧 3 Liters Daily",

        tip:"Maintain balanced nutrition and regular workouts."

    }

};

// ==========================================
// CHANGE PLAN
// ==========================================

const dietButtons = document.querySelectorAll(".diet-btn");

dietButtons.forEach(button=>{

    button.addEventListener("click",function(){

        dietButtons.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        const plan = this.dataset.plan;

        document.getElementById("breakfast").innerHTML = dietPlans[plan].breakfast;

        document.getElementById("lunch").innerHTML = dietPlans[plan].lunch;

        document.getElementById("snacks").innerHTML = dietPlans[plan].snacks;

        document.getElementById("dinner").innerHTML = dietPlans[plan].dinner;

        document.getElementById("water").innerHTML = dietPlans[plan].water;

        document.getElementById("tip").innerHTML = dietPlans[plan].tip;

        localStorage.setItem("dietPlan",plan);

    });

});

// ==========================================
// LOAD SAVED PLAN
// ==========================================

window.addEventListener("load",function(){

    const saved = localStorage.getItem("dietPlan");

    if(saved && dietPlans[saved]){

        document.querySelector(`[data-plan="${saved}"]`).click();

    }

});

// ==========================================
// WORKOUT PLANNER
// ==========================================

const workouts = {

    chest:{

        exercise1:"🏋 Bench Press - 4 × 10",

        exercise2:"💪 Incline Dumbbell Press - 3 × 12",

        exercise3:"🔥 Push Ups - 3 × Failure",

        duration:"60 Minutes",

        burn:"500 kcal",

        level:"Intermediate"

    },

    back:{

        exercise1:"🏋 Deadlift - 4 × 8",

        exercise2:"💪 Lat Pulldown - 4 × 12",

        exercise3:"🔥 Seated Cable Row - 3 × 15",

        duration:"65 Minutes",

        burn:"550 kcal",

        level:"Advanced"

    },

    legs:{

        exercise1:"🏋 Barbell Squat - 4 × 10",

        exercise2:"💪 Leg Press - 4 × 12",

        exercise3:"🔥 Walking Lunges - 3 × 20",

        duration:"70 Minutes",

        burn:"700 kcal",

        level:"Advanced"

    },

    shoulders:{

        exercise1:"🏋 Shoulder Press - 4 × 10",

        exercise2:"💪 Lateral Raises - 4 × 15",

        exercise3:"🔥 Front Raises - 3 × 15",

        duration:"55 Minutes",

        burn:"450 kcal",

        level:"Intermediate"

    },

    arms:{

        exercise1:"🏋 Barbell Curl - 4 × 10",

        exercise2:"💪 Tricep Pushdown - 4 × 12",

        exercise3:"🔥 Hammer Curl - 3 × 15",

        duration:"50 Minutes",

        burn:"400 kcal",

        level:"Beginner"

    },

    cardio:{

        exercise1:"🏃 Treadmill Running - 30 Minutes",

        exercise2:"🚴 Cycling - 20 Minutes",

        exercise3:"🔥 Jump Rope - 15 Minutes",

        duration:"60 Minutes",

        burn:"650 kcal",

        level:"All Levels"

    }

};

// ==========================================
// BUTTONS
// ==========================================

const workoutButtons = document.querySelectorAll(".workout-btn");

workoutButtons.forEach(button=>{

    button.addEventListener("click",function(){

        workoutButtons.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        const plan = this.dataset.workout;

        document.getElementById("exercise1").innerHTML = workouts[plan].exercise1;

        document.getElementById("exercise2").innerHTML = workouts[plan].exercise2;

        document.getElementById("exercise3").innerHTML = workouts[plan].exercise3;

        document.getElementById("duration").innerHTML = workouts[plan].duration;

        document.getElementById("burn").innerHTML = workouts[plan].burn;

        document.getElementById("level").innerHTML = workouts[plan].level;

        localStorage.setItem("workoutPlan",plan);

    });

});

// ==========================================
// LOAD LAST WORKOUT
// ==========================================

window.addEventListener("load",function(){

    const savedWorkout = localStorage.getItem("workoutPlan");

    if(savedWorkout && workouts[savedWorkout]){

        document.querySelector(`[data-workout="${savedWorkout}"]`).click();

    }

});
// ==========================================
// LOAD LAST WORKOUT
// ==========================================

window.addEventListener("load",function(){

    const savedWorkout = localStorage.getItem("workoutPlan");

    if(savedWorkout && workouts[savedWorkout]){

        document.querySelector(`[data-workout="${savedWorkout}"]`).click();

    }

});
// ==========================================
// FITNESS CHALLENGE TRACKER
// ==========================================

let completed = parseInt(localStorage.getItem("completedDays")) || 0;

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const completedDays = document.getElementById("completedDays");
const remainingDays = document.getElementById("remainingDays");
const streakCount = document.getElementById("streakCount");
const challengeMessage = document.getElementById("challengeMessage");

function updateChallenge(){

    progressText.innerHTML = `Day ${completed} / 30`;

    completedDays.innerHTML = completed;

    remainingDays.innerHTML = 30 - completed;

    streakCount.innerHTML = completed + " 🔥";

    progressFill.style.width = (completed / 30) * 100 + "%";

    if(completed == 0){

        challengeMessage.innerHTML =
        "🚀 Start your fitness journey today.";

    }

    else if(completed < 10){

        challengeMessage.innerHTML =
        "💪 Great start! Keep showing up every day.";

    }

    else if(completed < 20){

        challengeMessage.innerHTML =
        "🔥 Amazing consistency! You're getting stronger.";

    }

    else if(completed < 30){

        challengeMessage.innerHTML =
        "🏆 Almost there! Finish the challenge strong.";

    }

    else{

        challengeMessage.innerHTML =
        "🎉 Congratulations! You completed the 30-Day Fitness Challenge!";

    }

}

updateChallenge();

// ==========================================
// COMPLETE DAY
// ==========================================

document.getElementById("completeDay").addEventListener("click",function(){

    if(completed >= 30){

        alert("Challenge already completed!");

        return;

    }

    completed++;

    localStorage.setItem("completedDays",completed);

    updateChallenge();

});

// ==========================================
// RESET
// ==========================================

document.getElementById("resetChallenge").addEventListener("click",function(){

    if(confirm("Reset your challenge?")){

        completed = 0;

        localStorage.setItem("completedDays",0);

        updateChallenge();

    }

});