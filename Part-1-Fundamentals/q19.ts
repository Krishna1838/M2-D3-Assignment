interface User {
    id: number;
    name: string;
    email: string;
    isActive?: boolean;
}

const user1: User = {
    id: 1,
    name: "Krishna",
    email: "krishna@example.com",
    isActive: true
};

const user2: User = {
    id: 2,
    name: "Ravi",
    email: "ravi@example.com"
};

console.log(user1);
console.log(user2);