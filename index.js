// ===== DOM =====
const display = document.getElementById('display').getElementsByClassName('res-display')[0];
const digitButtons = document.querySelectorAll('.digit');
const operatorButtons = document.querySelectorAll('.operator');
const clearButton = document.getElementById('clear-btn');
const equalsButton = document.getElementById('equals-btn');
const backspaceButton = document.getElementById('backspace-btn');
const decimalButton = document.getElementById('decimal');

// ===== Core Logic =====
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
    if (b === 0) {
        alert("Cannot divide by zero!");
        return 0;
    }
    return a / b;
}

// ===== State =====
let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let resultDisplayed = false;

// ===== Event Listeners =====

digitButtons.forEach(button => {
    button.onclick = () => {
        // if a result is showing and the user starts typing a digit without
        // having selected an operator, assume they want to begin a fresh
        // calculation rather than append to the answer.
        if (resultDisplayed && currentOperator === null) {
            firstNumber = button.dataset.digit;
            resultDisplayed = false;
            updateDisplay();
            return;
        }
        if (resultDisplayed) {
            // otherwise ignore any key presses until the state is cleared
            return;
        }
        if (currentOperator === null) {
            firstNumber += button.dataset.digit;
        } else {
            secondNumber += button.dataset.digit;
        }
        updateDisplay();
    }
});

operatorButtons.forEach(button => {
    button.onclick = () => {
        if (firstNumber === '') return; // Prevent operator input before first number
        // clear the "resultDisplayed" flag so that subsequent digit presses
        // will populate the second operand.  This also handles the case where
        // the user clicks an operator immediately after getting a result.
        if (resultDisplayed) {
            resultDisplayed = false;
        }
        if (currentOperator !== null && secondNumber !== '') {
            operate();
        }
        currentOperator = button.dataset.operator;
        updateDisplay();
    }
});

clearButton.onclick = () => {
    firstNumber = '';
    secondNumber = '';
    currentOperator = null;
    resultDisplayed = false;
    updateDisplay();
}

equalsButton.onclick = () => {
    if (firstNumber === '' || currentOperator === null || secondNumber ==='')
        return;
    operate();
    resultDisplayed = true;
}

backspaceButton.onclick = () => {
    if (resultDisplayed) return;
    if (currentOperator === null) {
        firstNumber = firstNumber.slice(0, -1);
    } else {
        if (secondNumber !== '') {
        // Step 1: delete second number digits only
            secondNumber = secondNumber.slice(0, -1);
        } else {
        // Step 2: second is already empty -> now delete operator
            currentOperator = null;
        }
    }
    updateDisplay();
}

decimalButton.onclick = () => {    
    if (resultDisplayed && currentOperator === null) {
        // start a fresh number with a decimal point
        firstNumber = '0.';
        resultDisplayed = false;
        updateDisplay();
        return;
    }

    if (resultDisplayed) {
        return;
    }
    if (currentOperator === null) {
        if (firstNumber === '') {
            firstNumber = '0.';
        } else if (!firstNumber.includes('.')) {
            firstNumber += '.';
        }
    } else {
        if (secondNumber === '') {
            secondNumber = '0.';
        } else if (!secondNumber.includes('.')) {
            secondNumber += '.';
        }
    }
    updateDisplay();
}

// ===== Functions =====

function updateDisplay() {
    const firstText = firstNumber === '' ? '0' : firstNumber;
    const secondText = secondNumber === '' ? '' : secondNumber; // keep second blank if not typed yet
    const opText = currentOperator ? currentOperator : '';

    display.textContent = `${firstText} ${opText} ${secondText}`.trim();
}

function operate() {
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);
    let result;
    switch (currentOperator) {
        case '+': result = add(num1, num2); break;
        case '-': result = subtract(num1, num2); break;
        case '*': result = multiply(num1, num2); break;
        case '/': result = divide(num1, num2); break;
        default: return;
    }
    // optional rounding so display doesn't overflow
    result = Number.isFinite(result) ? Number(result.toPrecision(10)) : result;

    firstNumber = result.toString();
    secondNumber = '';
    currentOperator = null;
    updateDisplay();
}

// ===== Keyboard Support =====
document.addEventListener('keydown', (event) => {
    const key = event.key; 
    
    if (key >= '0' && key <= '9') {
        document.querySelector(`.digit[data-digit="${key}"]`).click();
    } else if (['+', '-', '*', '/'].includes(key)) {
        document.querySelector(`.operator[data-operator="${key}"]`).click();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        event.stopPropagation();
        equalsButton.click();
        return;
    } else if (key === 'Backspace') {
        backspaceButton.click();
    } else if (key === 'Escape') {
        clearButton.click();
    } else if (key === '.') {
        decimalButton.click();
    }
});

// init 
clearButton.click();