// ELSE-IF LADDER PROGRAM 1: Find the largest of three numbers

let num1 = 50;
let num2 = 75;
let num3 = 60;

console.log("Number 1:", num1);
console.log("Number 2:", num2);
console.log("Number 3:", num3);

if (num1 > num2 && num1 > num3) {
    console.log(num1, "is the largest number");
} else if (num2 > num1 && num2 > num3) {
    console.log(num2, "is the largest number");
} else if (num3 > num1 && num3 > num2) {
    console.log(num3, "is the largest number");
} else {
    console.log("All numbers are equal or two are same");
}
