function getfirstele<T>(ele:T[]): T|undefined{
    return ele[0];
}

console.log(getfirstele([1,2,3]));
console.log(getfirstele(["apple","orange","banana"]));
console.log(getfirstele([]));