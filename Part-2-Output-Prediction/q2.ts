let first: any = "hello";
let second: unknown = "world";

console.log(first.toUpperCase());

if (typeof second === "string") {
    console.log(second.toUpperCase());
}