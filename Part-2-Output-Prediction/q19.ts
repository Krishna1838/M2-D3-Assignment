function logMessage(): void {
 console.log("Done");
}
function fail(): never {
 throw new Error("Failed");
}
console.log(logMessage());
