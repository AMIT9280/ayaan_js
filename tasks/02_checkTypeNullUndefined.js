// DATA TYPES PROGRAM 2: Check the type of null and undefined

console.log("=== Checking type of null and undefined ===\n");

// Checking undefined
let a;
console.log("Variable 'a' with no assignment:");
console.log("Value:", a);
console.log("Type:", typeof a);

// Checking null
let b = null;
console.log("\nVariable 'b' assigned null:");
console.log("Value:", b);
console.log("Type:", typeof b);

// Comparing null and undefined
console.log("\n=== Comparing null and undefined ===");
console.log("null === undefined:", null === undefined);
console.log("null == undefined:", null == undefined);

// Function returning undefined
function testUndefined() {
    // No return statement
}
console.log("\nFunction with no return statement:");
console.log("Value:", testUndefined());
console.log("Type:", typeof testUndefined());

// Explicitly returning undefined
function testExplicitUndefined() {
    return undefined;
}
console.log("\nFunction explicitly returning undefined:");
console.log("Value:", testExplicitUndefined());
console.log("Type:", typeof testExplicitUndefined());
