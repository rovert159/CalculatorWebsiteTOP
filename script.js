function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    if(num2 === 0){
        // Set display to read an error message
        // Handle return if needed
    }
    else return num1 / num2;
}

function handleButtonClick(event) {
    const button = event.target;
    if(!(button.tagName === "BUTTON")) {
        console.log("Not a number");
        return;
    }
    else if (button.dataset.type == "num") {
        console.log(button.dataset.value);
        display.textContent += button.dataset.value;
    }
    else if (button.dataset.type === "op") {
        console.log(button.dataset.value);
    }
    else if (button.dataset.type === "decimal") {
        console.log(button.dataset.value);
    }
    else if (button.dataset.type === "clear") {
        console.log(button.dataset.value);
        display.textContent = ""
    }
}

let display = document.querySelector("#display");

const calculator = document.querySelector("#calculator");

calculator.addEventListener('click', handleButtonClick);