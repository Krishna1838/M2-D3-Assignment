"use strict";
const original = [1, 2, 3];
const copy = original;
copy.push(4);
console.log(original);
console.log(copy === original);
