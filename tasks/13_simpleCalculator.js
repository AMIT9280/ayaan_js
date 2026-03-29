// SWITCH CASE PROGRAM 1: Simple calculator using switch case

let num1 = 15;
let num2 = 5;
let operator = "+";

console.log("Number 1:", num1);
console.log("Number 2:", num2);
console.log("Operator:", operator);
console.log("Result:");

switch (operator) {
    case "+":
        console.log(num1, "+", num2, "=", num1 + num2);
        break;
    case "-":
        console.log(num1, "-", num2, "=", num1 - num2);
        break;
    case "*":
        console.log(num1, "*", num2, "=", num1 * num2);
        break;
    case "/":
        if (num2 !== 0) {
            console.log(num1, "/", num2, "=", num1 / num2);
        } else {
            console.log("Cannot divide by zero");
        }
        break;
    case "%":
        console.log(num1, "%", num2, "=", num1 % num2);
        break;
    default:
        console.log("Invalid operator");
}
