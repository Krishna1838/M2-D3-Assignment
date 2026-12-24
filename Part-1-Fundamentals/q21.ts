function convert(value:string|number):string|number{
    if(typeof value === "string"){
        return value.toUpperCase();
    }
    else{
        return value*value;
    }
}

console.log(convert("krishna"));
console.log(convert(5));