let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));

if(isNaN(num1) || isNaN(num2)){
    num1 = 0
    num2 = 0
}

let addition = num1 + num2;
let subtraction = num1 - num2;
let multiplication = num1 * num2;
let division = num1 / num2;
let modulus = num1 % num2;

if (isNaN(division) || isNaN(modulus)) {
    division = 0
    modulus = 0
}

document.write("Addition: ",  addition, "<br>");
document.write("Subtraction: ", subtraction, "<br>");
document.write("Multiplication: ", multiplication, "<br>");
document.write("Division: ", division, "<br>");
document.write("Modulus: ", modulus, "<br>");