// copy array
const originalArray = [1, 2, 3];
const copyArray = [];

for(const arr of originalArray) {
    copyArray.push(arr);
}
console.log(originalArray);
console.log(copyArray);

console.log("After change a value");

copyArray[0] = 99;

console.log(originalArray);
console.log(copyArray);
