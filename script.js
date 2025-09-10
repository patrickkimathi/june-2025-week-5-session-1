// =====================
// Part 1: Variables & Conditionals
// =====================
document.getElementById("checkAgeBtn").addEventListener("click", function() {
  let age = document.getElementById("ageInput").value;

  // Conditional check
  if (age >= 18) {
    document.getElementById("ageResult").textContent = "✅ You are eligible!";
  } else {
    document.getElementById("ageResult").textContent = "❌ Sorry, you are underage.";
  }
});

// =====================
// Part 2: Functions
// =====================

// Function to calculate sum
function calculateSum(a, b) {
  return a + b;
}

// Function to format a message
function formatMessage(name) {
  return `Hello, ${name}! Welcome to JavaScript practice.`;
}

document.getElementById("sumBtn").addEventListener("click", function() {
  let n1 = parseInt(document.getElementById("num1").value);
  let n2 = parseInt(document.getElementById("num2").value);

  let sum = calculateSum(n1, n2);
  document.getElementById("sumResult").textContent = "Sum = " + sum;

  console.log(formatMessage("Coder")); // Just for demonstration
});

// =====================
// Part 3: Loops
// =====================

// Example 1: Countdown using while loop
document.getElementById("countdownBtn").addEventListener("click", function() {
  let countdown = 5;
  let result = "";

  while (countdown > 0) {
    result += countdown + " ";
    countdown--;
  }
  document.getElementById("countdownResult").textContent = result + "🚀";
});

// Example 2: for loop to generate a list
let fruits = ["Apple", "Banana", "Mango", "Orange"];
let fruitList = "<ul>";
for (let i = 0; i < fruits.length; i++) {
  fruitList += `<li>${fruits[i]}</li>`;
}
fruitList += "</ul>";
document.getElementById("dynamicList").innerHTML = fruitList;

// =====================
// Part 4: DOM Manipulation
// =====================

// Toggle dark mode
document.getElementById("toggleBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});