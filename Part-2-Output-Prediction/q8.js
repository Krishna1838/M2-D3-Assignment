"use strict";
const a = 0;
const b = "";
const c = null;
console.log(a || 10, a ?? 10);
console.log(b || "default", b ?? "default");
console.log(c || "fallback", c ?? "fallback");
