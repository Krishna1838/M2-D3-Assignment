function printLength(value: string | number) {
 if (typeof value === "string") {
 console.log(value.length);
 } else {
 console.log(value.toFixed(2));
 }
}
printLength("TypeScript");
printLength(12.5);
