// DATA TYPES PROGRAM 3: Demonstrate boolean values

console.log("=== Demonstrating Boolean Values ===\n");

// Direct boolean values
let isTrue = true;
let isFalse = false;

console.log("Direct boolean values:");
console.log("isTrue =", isTrue, "| Type:", typeof isTrue);
console.log("isFalse =", isFalse, "| Type:", typeof isFalse);

// Boolean values from comparisons
console.log("\n=== Boolean values from comparisons ===");
console.log("5 > 3 =", 5 > 3);
console.log("10 < 5 =", 10 < 5);
console.log("7 === 7 =", 7 === 7);
console.log("5 !== 10 =", 5 !== 10);

// Boolean values from logical operations
console.log("\n=== Boolean values from logical operations ===");
console.log("true && false =", true && false);
console.log("true || false =", true || false);
console.log("!true =", !true);
console.log("!false =", !false);

// Truthy and Falsy values
console.log("\n=== Truthy and Falsy values ===");
console.log("Boolean(1) =", Boolean(1));
console.log("Boolean(0) =", Boolean(0));
console.log("Boolean('hello') =", Boolean('hello'));
console.log("Boolean('') =", Boolean(''));
console.log("Boolean(null) =", Boolean(null));
console.log("Boolean(undefined) =", Boolean(undefined));
console.log("Boolean([]) =", Boolean([]));
console.log("Boolean({}) =", Boolean({}));

// Using boolean in conditions
console.log("\n=== Using boolean in conditions ===");
let age = 18;
let canVote = age >= 18;
console.log("Age:", age);
console.log("Can vote:", canVote);

if (canVote) {
    console.log("Person is eligible to vote!");
}
