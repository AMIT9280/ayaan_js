let num1 = 20;
let num2 = 10;

console.log("press + for Addition")
console.log("press - for Subtraction")
console.log("press * for Multiplication")
console.log("press / for Division")
console.log("press % for Modulus")

let oprator = "+";

switch (oprator) {
    case "+":
        console.log("Addition result:", num1 + num2);
        break;
    case "-":
        console.log("Subtraction result:", num1 - num2);
        break;
    case "*":
        console.log("Multiplication result:", num1 * num2);
        break;
    case "/":
        console.log("Division result:", num1 / num2);
        break;
    case "%":
        console.log("Modulus result:", num1 % num2);
        break;
    default:
        console.log("Invalid operator");
}