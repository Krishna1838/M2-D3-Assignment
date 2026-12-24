"use strict";
const user = { name: "Maya" };
console.log(user.address?.city);
console.log(user.address?.city ?? "Unknown");
