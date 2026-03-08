// oprators:

// 1) Arithmetic Operators: +, -, *, /, %, ++, --
// 2) Assignment Operators: =, +=, -=, *=, /=, %=
// 3) Comparison Operators: ==, ===, !=, !==, >, <, >=, <=
// 4) Logical Operators: &&, ||, !
// 5) Bitwise Operators: &, |, ^, ~, <<, >>, >>>
// 6) Ternary Operator: condition ? expression1 : expression2
// 7) Type Operators: typeof, instanceof
// 8) Spread Operator: ...
// 9) Rest Operator: ...
// 10) Nullish Coalescing Operator: ??
// 11) special Operators: dot., new, plus(+)

let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:")); // 55.00 typecasting string to number

console.log("Type of num1: " + typeof num1);
console.log("Type of num2: " + typeof num2);

let addition = num1 + num2;
let subtraction = num1 - num2;
let multiplication = num1 * num2;
let division = num1 / num2;
let modulus = num1 % num2;

console.log("Addition: ",  addition);
console.log("Subtraction: ", subtraction);
console.log("Multiplication: ", multiplication);
console.log("Division: ", division);
console.log("Modulus: ", modulus);