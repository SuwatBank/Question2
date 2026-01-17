const prompt = require("prompt-sync")({ sigint: true });
// For user input length of array
let arrLength = Number(prompt("Please input length of array "));
let arr = [];

for (let i = 0; i < arrLength; i++) {
  // For user input number in array
  let inputNum = Number(
    prompt(`Please input the number for array position ${i + 1} : `)
  );
  // Sort that number is int
  if (inputNum % 1 == 0) {
    arr.push(inputNum);
  }
}

// Sort arr decending and select only top 3 number
let sortArr = arr.sort().slice(-3);

// Multi top3 of max number in array
const multiArr = sortArr.reduce((total, currentNum) => total * currentNum, 1);

console.log(sortArr);
console.log(multiArr);
