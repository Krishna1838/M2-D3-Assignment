interface Task {
    id: number;
    title: string;
    status: boolean;
}

const task1: Task = {
    id: 1,
    title: "1st task",
    status: true
};

const task2: Task = {
    id: 2,
    title: "2nd task",
    status: false
};

const taskarr: Task[] = [task1, task2];
const completedTasks: Task[] = [];
for (let i = 0; i < taskarr.length; i++) {
    if (taskarr[i].status === true) {
        completedTasks.push(taskarr[i]);
    }
}
console.log(completedTasks);