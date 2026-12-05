
let currentInput = "0";
let previousInput = "";
let operator = null;
let resetScreen = false;

const display = document.getElementById("display");

// Update calculator display
function updateDisplay() {
    display.value = currentInput;
}

// Enter numbers
function appendNumber(number) {

    if (currentInput === "Error") {
        clearAll();
    }

    if (resetScreen) {
        currentInput = number;
        resetScreen = false;
    } 
    else if (currentInput === "0") {
        currentInput = number;
    } 
    else {
        currentInput += number;
    }

    updateDisplay();
}

// Enter decimal point
function appendDecimal() {

    if (currentInput === "Error") {
        clearAll();
    }

    if (resetScreen) {
        currentInput = "0";
        resetScreen = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select arithmetic operator
function chooseOperator(selectedOperator) {

    if (currentInput === "Error") return;

    if (operator !== null && !resetScreen) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    resetScreen = true;
}

// Perform calculation
function calculate() {

    if (operator === null || resetScreen) return;

    const num1 = Number(previousInput);
    const num2 = Number(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                currentInput = "Error";
                previousInput = "";
                operator = null;
                resetScreen = true;
                updateDisplay();
                return;
            }

            result = num1 / num2;
            break;
    }

    if (!Number.isFinite(result)) {
        currentInput = "Error";
    } else {
        currentInput = String(Number(result.toPrecision(12)));
    }

    previousInput = "";
    operator = null;
    resetScreen = true;

    updateDisplay();
}

// Percentage calculation
function percentage() {

    if (currentInput === "Error") return;

    currentInput = String(Number(currentInput) / 100);

    resetScreen = true;
    updateDisplay();
}

// Clear current entry
function clearEntry() {

    currentInput = "0";
    resetScreen = false;

    updateDisplay();
}

// Clear entire calculator
function clearAll() {

    currentInput = "0";
    previousInput = "";
    operator = null;
    resetScreen = false;

    updateDisplay();
}

// Initial display
updateDisplay();
