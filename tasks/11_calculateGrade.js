// ELSE-IF LADDER PROGRAM 2: Calculate grade based on marks

let marks = 85;

console.log("Marks:", marks);
console.log("Grade: ", end = "");

if (marks >= 90) {
    console.log("A");
} else if (marks >= 80) {
    console.log("B");
} else if (marks >= 70) {
    console.log("C");
} else if (marks >= 60) {
    console.log("D");
} else if (marks >= 50) {
    console.log("E");
} else {
    console.log("F - Fail");
}

// Grade criteria explanation
console.log("\nGrade Criteria:");
console.log("90-100: A");
console.log("80-89: B");
console.log("70-79: C");
console.log("60-69: D");
console.log("50-59: E");
console.log("Below 50: F - Fail");
