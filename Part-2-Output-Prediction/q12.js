"use strict";
function run() {
    var x = 1;
    if (true) {
        let y = 2;
        var z = 3;
        console.log(y);
    }
    console.log(x, z);
}
run();
