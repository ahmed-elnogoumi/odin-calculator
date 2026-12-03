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

// Operate function
function operate(a, b, operator) {
    switch (operator) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "×":
            return multiply(a, b);
        case "*": // Putting this in for multiplaction in-case I need to debug
            return multiply(a, b);
        case "÷":
            return divide(a, b);
        case "/": // Putting this in for division in-case I need to debug
            return divide(a, b);
    }
}

// Number key functionality
var numbers = document.querySelectorAll(".number")

numbers.forEach((element) => {
    element.addEventListener("click", (e) => {
        numberField.textContent += element.textContent;
    })
})

