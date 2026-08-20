// =====================================
// GET ELEMENTS
// =====================================

const currentDisplay =
    document.getElementById("currentDisplay");

const previousDisplay =
    document.getElementById("previousDisplay");

const numberButtons =
    document.querySelectorAll("[data-number]");

const operatorButtons =
    document.querySelectorAll("[data-operation]");

const functionButtons =
    document.querySelectorAll("[data-action]");


// =====================================
// CALCULATOR VARIABLES
// =====================================

let currentNumber = "";

let previousNumber = "";

let operation = null;


// =====================================
// UPDATE DISPLAY
// =====================================

function updateDisplay() {

    if (currentNumber === "") {
        currentDisplay.textContent = "0";
    } else {
        currentDisplay.textContent = currentNumber;
    }

    if (previousNumber !== "" && operation !== null) {

        previousDisplay.textContent =
            `${previousNumber} ${getDisplayOperator(operation)}`;

    } else {

        previousDisplay.textContent = "0";

    }
}


// =====================================
// DISPLAY OPERATOR
// =====================================

function getDisplayOperator(operator) {

    if (operator === "*") {
        return "×";
    }

    if (operator === "/") {
        return "÷";
    }

    if (operator === "-") {
        return "−";
    }

    return operator;
}


// =====================================
// ADD NUMBER
// =====================================

function addNumber(number) {

    // Prevent multiple decimal points

    if (
        number === "." &&
        currentNumber.includes(".")
    ) {
        return;
    }


    // Don't allow multiple leading zeros

    if (
        currentNumber === "0" &&
        number !== "."
    ) {
        currentNumber = "";
    }


    currentNumber += number;

    updateDisplay();
}


// =====================================
// SELECT OPERATION
// =====================================

function selectOperation(selectedOperation) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }


    // If an operation already exists,
    // calculate the previous result first.

    if (
        previousNumber !== "" &&
        currentNumber !== ""
    ) {

        calculate();

    }


    previousNumber = currentNumber;

    currentNumber = "";

    operation = selectedOperation;

    updateDisplay();
}


// =====================================
// CALCULATE RESULT
// =====================================

function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        operation === null
    ) {
        return;
    }


    const firstNumber =
        parseFloat(previousNumber);

    const secondNumber =
        parseFloat(currentNumber);


    let result;


    switch (operation) {

        case "+":
            result = firstNumber + secondNumber;
            break;


        case "-":
            result = firstNumber - secondNumber;
            break;


        case "*":
            result = firstNumber * secondNumber;
            break;


        case "/":

            if (secondNumber === 0) {

                currentNumber = "Error";

                previousNumber = "";

                operation = null;

                updateDisplay();

                return;
            }

            result = firstNumber / secondNumber;

            break;


        default:
            return;

    }


    // Avoid extremely long decimal values

    result =
        Number(result.toFixed(10));


    currentNumber =
        result.toString();

    previousNumber = "";

    operation = null;

    updateDisplay();
}


// =====================================
// CLEAR CALCULATOR
// =====================================

function clearCalculator() {

    currentNumber = "";

    previousNumber = "";

    operation = null;

    updateDisplay();
}


// =====================================
// DELETE LAST CHARACTER
// =====================================

function deleteNumber() {

    if (
        currentNumber === "Error" ||
        currentNumber === ""
    ) {
        return;
    }


    currentNumber =
        currentNumber.slice(0, -1);


    updateDisplay();
}


// =====================================
// PERCENTAGE
// =====================================

function calculatePercentage() {

    if (currentNumber === "") {
        return;
    }


    const number =
        parseFloat(currentNumber);


    currentNumber =
        (number / 100).toString();


    updateDisplay();
}


// =====================================
// NUMBER BUTTON EVENTS
// =====================================

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        addNumber(button.dataset.number);

    });

});


// =====================================
// OPERATOR EVENTS
// =====================================

operatorButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedOperation =
            button.dataset.operation;


        if (selectedOperation === "%") {

            calculatePercentage();

        } else {

            selectOperation(selectedOperation);

        }

    });

});


// =====================================
// FUNCTION BUTTON EVENTS
// =====================================

functionButtons.forEach(button => {

    button.addEventListener("click", () => {

        const action =
            button.dataset.action;


        if (action === "clear") {

            clearCalculator();

        }


        if (action === "delete") {

            deleteNumber();

        }


        if (action === "equals") {

            calculate();

        }

    });

});


// =====================================
// KEYBOARD SUPPORT
// =====================================

document.addEventListener("keydown", (event) => {

    const key = event.key;


    // Numbers

    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {

        addNumber(key);

        return;

    }


    // Operators

    if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/"
    ) {

        selectOperation(key);

        return;

    }


    // Percentage

    if (key === "%") {

        calculatePercentage();

        return;

    }


    // Enter or =

    if (
        key === "Enter" ||
        key === "="
    ) {

        event.preventDefault();

        calculate();

        return;

    }


    // Backspace

    if (key === "Backspace") {

        deleteNumber();

        return;

    }


    // Escape

    if (key === "Escape") {

        clearCalculator();

        return;

    }

});


// =====================================
// INITIAL DISPLAY
// =====================================

updateDisplay();