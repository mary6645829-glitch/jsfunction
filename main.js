
function SumEvenNumbers(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) { 
      total += numbers[i];
    }
  }
  return total;
}
const arr = [13, 44, 59, 78];
const resultJS = SumEvenNumbers(arr);
console.log(`Сумма чётных чисел: ${resultJS}`);

const SumEvenNumbersModern = (numbers) =>
  numbers
    .filter(num => num % 2 === 0) 
    .reduce((sum, num) => sum + num, 0); 

console.log(`Сумма чётных чисел: ${SumEvenNumbersModern(arr)}`);















function findNumberIndexLoop(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; 
    }
  }
  return null; 
}
const numbers = [13, 44, 59, 78];
console.log(findNumberIndexLoop(numbers, 44)); 
console.log(findNumberIndexLoop(numbers, 5));