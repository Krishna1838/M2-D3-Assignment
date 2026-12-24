"use strict";
function logMessage() {
    console.log("Done");
}
function fail() {
    throw new Error("Failed");
}
console.log(logMessage());
// What happens if fail() is called?
