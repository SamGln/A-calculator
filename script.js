// Select the items
const reset = document.querySelector("#reset");
const divide = document.querySelector("#divide");
const multiplication = document.querySelector("#multiplication");
const backspace = document.querySelector("#backspace");
const seven = document.querySelector("#seven");
const eight = document.querySelector("#eight");
const nine = document.querySelector("#nine");
const subtraction = document.querySelector("#subtraction");
const four = document.querySelector("#four");
const five = document.querySelector("#five");
const six = document.querySelector("#six");
const addition = document.querySelector("#addition");
const one = document.querySelector("#one");
const two = document.querySelector("#two");
const three = document.querySelector("#three");
const equal = document.querySelector("#equal");
const percentage = document.querySelector("#percentage");
const zero = document.querySelector("#zero");
const comma = document.querySelector("#comma");
const no_calculation = document.querySelector("#no_calculation");
const history_id = document.querySelector("#history_id");
const calculation_field = document.querySelector("#calculation_field");
const result_field = document.querySelector("#result_field");
const clear = document.querySelector("#clear");

// Variables
let character_string;
let character_split;

// detect events
clear.addEventListener("click", () => {
    clearLocalStorage();
    removeElement();
    no_calculation.style.display = "block";
});
reset.addEventListener('click', () => {
    calculation_field.value = "";
    result_field.textContent = 0;
});
equal.addEventListener('click', () => {
    prepareOperation();
});

// 
divide.addEventListener('click', () => {
    displayDivide();
});
multiplication.addEventListener('click', () => {
    displayMultiplication();
});
subtraction.addEventListener('click', () => {
    displaySubtraction();
});
addition.addEventListener('click', () => {
    displayAddition();
}); 
percentage.addEventListener('click', () => {
    displayPercentage();
});

// 
comma.addEventListener('click', () => {
    displayComma();
});
zero.addEventListener('click', () => {
    displayZero();
});
one.addEventListener('click', () => {
    displayOne();
});
two.addEventListener('click', () => {
    displayTwo();
});
three.addEventListener('click', () => {
    displayThree();
});
four.addEventListener('click', () => {
    displayFour();
});
five.addEventListener('click', () => {
    displayFive();
});
six.addEventListener('click', () => {
    displaySix();
});
seven.addEventListener('click', () => {
    displaySeven();
});
eight.addEventListener('click', () => {
    displayEight();
});
nine.addEventListener('click', () => {
    displayNine();
});


// Functions display numbers
function displayZero() {
    calculation_field.value += "0";
}
function displayOne() {
    calculation_field.value += "1";
}
function displayTwo() {
    calculation_field.value += "2";
}
function displayThree() {
    calculation_field.value += "3";
}
function displayFour() {
    calculation_field.value += "4";
}
function displayFive() {
    calculation_field.value += "5";
}
function displaySix() {
    calculation_field.value += "6";
}
function displaySeven() {
    calculation_field.value += "7";
}
function displayEight() {
    calculation_field.value += "8";
}
function displayNine() {
    calculation_field.value += "9";
}

// Functions displays operator symbols
function displayDivide() {
    try {
        limitToTwoNumbers();
        checks_consecutive_operators();
        calculation_field.value += " ÷ ";
    } catch (error) {
        console.log(error.message);
    }
}
function displayMultiplication() {
    try {
        limitToTwoNumbers();
        checks_consecutive_operators();
        calculation_field.value += " × ";
    } catch (error) {
        console.log(error.message);
    }
}
function displaySubtraction() {
    try {
        limitToTwoNumbers();
        checks_consecutive_operators();
        calculation_field.value += " - ";
    } catch (error) {
        console.log(error.message);
    }
}
function displayAddition() {
    try {
        limitToTwoNumbers();
        checks_consecutive_operators();
        calculation_field.value += " + ";
    } catch (error) {
        console.log(error.message);
    }
}
function displayPercentage() {
    try {
        checks_consecutive_operators();
        calculation_field.value += " % ";
    } catch (error) {
        console.log(error.message);
    }
}
function displayComma() {
    try {
        check_consecutive_comma();
        calculation_field.value += ".";
    } catch (error) {
        console.log(error.message);
    }
}

// 

function prepareOperation() {
    character_string = calculation_field.value;
    character_split = character_string.split(" ");
    let result;
    try {
        if (character_split[1] === "+") {
        result = Number(character_split[0]) + Number(character_split[2]);
        } else if(character_split[1] === "-") {
            result = Number(character_split[0]) - Number(character_split[2]);
        } else if(character_split[1] === "÷") {
            checksDivisionError(character_split[2]);
            result = Number(character_split[0]) / Number(character_split[2]);
        } else if(character_split[1] === "×") {
            result = Number(character_split[0]) * Number(character_split[2]);
        } else if(character_split[1] === "%") {
            result = Number(character_split[0] / 100);
            displayResult(result); 
            addHistory(character_string, String(result));
            return;
        } else {
            return;
        }
        check_faisability(character_split[0], character_split[2]);
        displayResult(result); 
        addHistory(character_string, String(result));
    } catch (error) {
        result_field.textContent = error.message;
        console.log(error.message);
    }
}

// function prepareOperation() {
//     character_string = calculation_field.value;
//     character_split = character_string.split(" ");
//     let cumul = Number(character_split[0]);
//     for (let i = 1; i < character_split.length; i++) {
//         if (character_split[i] === "+") {
//             cumul += Number(character_split[i+1]);
//         } else if (character_split[i] === "-") {
//             cumul -= Number(character_split[i+1]);
//         } else if (character_split[i] === "÷") {
//             if(Number(character_split[i+1]) === 0) throw new Error("Cannot divide by zero");
//             cumul /= Number(character_split[i+1]);
//         } else if (character_split[i] === "×") {
//             cumul *= Number(character_split[i+1]);
//         } else if (character_split[i] === "%") {
//             cumul /= 100;
//         }
//     }
//     try {
//         check_operation_possibiliy(cumul);
//         displayResult(cumul);
//         addHistory(character_string, String(cumul));
//     } catch (error) {
//         console.log(error.message);
//     }
    
// }

// function prepareOperation() {
//     character_string = calculation_field.value;
//     character_split = character_string.split(" ");
//     let cumul = 0;
//     let multi = [];
//     for (let i = 1; i < character_split.length; i++) {
//         if (character_split[i] === "×") {
//             multi.push(Number(character_split[i-1]) * Number(character_split[i+1]));
//         }
//     } 
//     console.log(multi);
// }

// function multiplication_operation(nombreA, nombreB) {
//     return nombreA * nombreB;
// }


// Display Result
function displayResult(result) {
    result_field.textContent = Number(result.toFixed(2));
}

function check_faisability(number1, number2) {
    if (number1 === "" || number2 === "") throw new Error("Impossible Operation");
    // if (Number.isNaN(Number(number1)) || Number.isNaN(Number(number2))) throw new Error("Impossible Operation");
}

// BackSpace
backspace.addEventListener('click', () => {
    character_string = calculation_field.value;
    let one_fewer_character;
    let last_string = character_string.slice(-1);
    if (last_string !== " ") {
        one_fewer_character = character_string.slice(0, -1);
    } else {
        one_fewer_character = character_string.slice(0, -2);
    }
    calculation_field.value = one_fewer_character;
});

// Errors Handling
function checksDivisionError(secondNumber) {
    if (Number(secondNumber) === 0) throw new Error("Cannot divide by zero");
}

function checks_consecutive_operators() {
    const check_characters = calculation_field.value;
    // console.log(check_characters.endsWith(" ÷ "));
    if (check_characters.endsWith(" + ") || check_characters.endsWith(" - ") || check_characters.endsWith(" ÷ ") || check_characters.endsWith(" × ") || check_characters.endsWith(" % ")) {
        throw new Error("Consecutive operators");
    }
}

function check_consecutive_comma() {
    const check_comma = calculation_field.value;
    if (check_comma.endsWith(".")) {
        throw new Error("Consecutive comma");
    }
}


function limitToTwoNumbers() {
    character_string = calculation_field.value;
    character_split = character_string.split(" ");
    if (character_split.length >= 3) {
        throw new Error("Stop ! operations limited to two numbers");
    }
}

// 
function addHistory(operation, result) {
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const oneTimeOperation = {operation, result, hours, minutes};
    if (localStorage.getItem("listOperations") === null) {
        localStorage.setItem("listOperations", JSON.stringify([oneTimeOperation]));
        no_calculation.style.display = "none";
        removeElement();
        display_backup_operations();
    } else {
        let backup = JSON.parse(localStorage.getItem("listOperations"));
        backup.push(oneTimeOperation);
        localStorage.setItem("listOperations", JSON.stringify(backup));
        removeElement();
        display_backup_operations();
    }
}

function display_backup_operations() {
    const backup = JSON.parse(localStorage.getItem("listOperations"));
    backup.forEach(content => {
        let history_list = document.createElement("div");
        let history_block = document.createElement("div");
        let hours = document.createElement("div");
        let history_operation = document.createElement("div");
        let history_result = document.createElement("div");

        history_list.classList.add("history_list");
        history_block.classList.add("history_block");
        hours.classList.add("hours");
        history_operation.classList.add("history_operation");
        history_result.classList.add("history_result");

        history_result.textContent = content.result;
        history_operation.textContent = content.operation;
        hours.textContent = content.hours + ":" + content.minutes;
         
        history_block.append(history_operation, history_result);
        history_list.append(hours, history_block);
        history_id.append(history_list);
    });
}

function removeElement() {
    const hours = document.querySelectorAll(".hours");
    const history_operation = document.querySelectorAll(".history_operation");
    const history_result = document.querySelectorAll(".history_result");
    const history_block = document.querySelectorAll(".history_block");
    const history_list = document.querySelectorAll(".history_list");
    hours.forEach(element => element.remove());
    history_operation.forEach(element => element.remove());
    history_result.forEach(element => element.remove());
    history_block.forEach(element => element.remove());
    history_list.forEach(element => element.remove());
}

function clearLocalStorage() {
    localStorage.removeItem("listOperations");
}


// Check LocalStorage
if (localStorage.getItem("listOperations") !== null) {
    display_backup_operations();
} else {
    no_calculation.style.display = "block";
}
