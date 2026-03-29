// ELSE-IF LADDER PROGRAM 3: Check whether a year is leap year or not

let year = 2024;

console.log("Year:", year);

if (year % 4 === 0) {
    if (year % 100 === 0) {
        if (year % 400 === 0) {
            console.log(year, "is a leap year");
        } else {
            console.log(year, "is not a leap year");
        }
    } else {
        console.log(year, "is a leap year");
    }
} else {
    console.log(year, "is not a leap year");
}

// Alternative using else-if ladder
console.log("\n--- Alternative Method ---");
if (year % 400 === 0) {
    console.log(year, "is a leap year");
} else if (year % 100 === 0) {
    console.log(year, "is not a leap year");
} else if (year % 4 === 0) {
    console.log(year, "is a leap year");
} else {
    console.log(year, "is not a leap year");
}
