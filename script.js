// Setting up variables
let numberA;
let numberB;
let operator;

// Functionality set-up for calculator value manipulation
let numberField = document.querySelector("#numberField");

// Operator functionality
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// Number key functionality
var numbers = document.querySelectorAll(".number")

numbers.forEach((element) => {
    element.addEventListener("click", (e) => {
        numberField.textContent += element.textContent;
    })
})