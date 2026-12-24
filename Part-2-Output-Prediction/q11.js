"use strict";
const user = { name: "Asha" };
const another = { ...user };
another.name = "Ravi";
console.log(user.name);
console.log(another.name);
