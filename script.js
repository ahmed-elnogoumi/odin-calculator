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
var numbers = document.querySelectorAll(".number");

numbers.forEach((element) => {
    element.addEventListener("click", (e) => {
        numberField.textContent += element.textContent;
    })
})

/*
    How to run operations
    1. On clicking operator key (x)
    2. If numberfield has nothing... don't change operator variable (x)
    3. If the numberfield has something?
       3a. If operator variable is empty, add number from number field to NumberA and add operator to the operator variable
       3b. If operator variable is not empty (this is assuming it's clicked again...) then push the number from the number field to NumberB and calculate using A, B and the Operator... push the operator used into a payload variable and then once the calculation is done, hold onto the payload variable

    How to run equality? [TO-DO]
    [PRELIMINARY LOGIC]
    1. If A and Operator are filled... operate on A, use the operator and payload the numberfield into the operator as number B
    2. Put it back into the numberfield... reinitialize everything...

    To solve...
    1. How do I fully reinitialize the calculator?
    2. When can I use the equal key instead of only pushing variables? / How does the equal key "know" when it can calculate things?
*/

//TODO: Figure out the bug where numbers add on after a calculation is done
var operationKeys = document.querySelectorAll(".operator")
operationKeys.forEach((element) => {
element.addEventListener("click", (e) => {
     if (numberField.textContent !== "") {
            if (numberA === undefined) {
                numberA = parseFloat(numberField.textContent);
                numberField.textContent = "";
                operator = element.textContent;
                console.log(numberA, operator);
            } else if (numberA !== undefined) {
                numberB = parseFloat(numberField.textContent);
                numberField.textContent = "";
                numberField.textContent = operate(numberA, numberB, operator);
                numberA = undefined;
                numberB = undefined;
            } 
        }
    }
);

   
})

var equalKey = document.querySelector("#equal");
equalKey.addEventListener("click", (e) => console.log(equalKey.textContent));