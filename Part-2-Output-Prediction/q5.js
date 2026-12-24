"use strict";
function printLength(value) {
    if (typeof value === "string") {
        console.log(value.length);
    }
    else {
        console.log(value.toFixed(2));
    }
}
printLength("TypeScript");
printLength(12.5);
