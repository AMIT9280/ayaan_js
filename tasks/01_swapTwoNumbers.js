// DATA TYPES PROGRAM 1: Swap two numbers

let a = 10;
let b = 20;

console.log("Before swap:");
console.log("a =", a);
console.log("b =", b);

// Method 1: Using temporary variable
let temp = a;
a = b;
b = temp;

console.log("\nAfter swap (using temp variable):");
console.log("a =", a);
console.log("b =", b);

// Method 2: Without using temporary variable (destructuring)
let x = 5;
let y = 15;
console.log("\nBefore swap (Method 2):");
console.log("x =", x);
console.log("y =", y);

[x, y] = [y, x];

console.log("After swap (using destructuring):");
console.log("x =", x);
console.log("y =", y);
