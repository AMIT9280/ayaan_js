function calculate(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    }

    if (operator === "-") {
        return num1 - num2;
    }

    if (operator === "*") {
        return num1 * num2;
    }

    if (operator === "/") {
        if (num2 === 0) {
            return "Division by zero is not allowed";
        }

        return num1 / num2;
    }

    return "Invalid operator. Please choose +, -, * or /";
}

const firstNumber = Number(prompt("Enter first number:"));
const secondNumber = Number(prompt("Enter second number:"));
const userChoice = prompt("Choose an operator: +, -, * or /");

const answer = calculate(firstNumber, secondNumber, userChoice);

console.log("Answer:", answer);
document.write("Answer: " + answer);
