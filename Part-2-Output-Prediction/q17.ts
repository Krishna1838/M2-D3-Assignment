function identity<T>(value: T): T {
 return value;
}
const result = identity<number>(5);
console.log(typeof result, result);
