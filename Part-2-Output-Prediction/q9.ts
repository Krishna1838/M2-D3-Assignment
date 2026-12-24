type Profile = { name: string; address?: { city: string } };
const user: Profile = { name: "Maya" };
console.log(user.address?.city);
console.log(user.address?.city ?? "Unknown");
