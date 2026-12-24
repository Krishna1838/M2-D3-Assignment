"use strict";
function greet(name = "Guest") {
    console.log("Hello " + name);
}
greet();
greet(undefined);
greet(null);
