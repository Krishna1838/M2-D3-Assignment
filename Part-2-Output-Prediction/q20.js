"use strict";
async function getValue() {
    return 5;
}
console.log(getValue());
getValue().then(value => console.log(value));
