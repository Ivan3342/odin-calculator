function add(a, b) {
    return a + b
}

function sub(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    return a / b
}

let firstNumber;
let operationSymbol;
let secondNumber;

function operate(operationSymbol, firstNumber, secondNumber) {
    switch (operationSymbol) {
        case '+':
            add(firstNumber, secondNumber);
            break;
        case '-':
            sub(firstNumber, secondNumber);
            break;
        case '*':
            multiply(firstNumber, secondNumber);
            break;
        case '/':
            divide(firstNumber, secondNumber);
            break;
        default:
            throw(TypeError)
    }
}