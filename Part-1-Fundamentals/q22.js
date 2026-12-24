"use strict";
const task1 = {
    id: 1,
    title: "1st task",
    status: true
};
const task2 = {
    id: 2,
    title: "2nd task",
    status: false
};
const taskarr = [task1, task2];
for (let i = 0; i < taskarr.length; i++) {
    if (taskarr[i].status === true) {
        console.log(taskarr[i]);
    }
}
