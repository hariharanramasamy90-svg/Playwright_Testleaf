//Common Methods
//Adding & Removing Elements
let fruits = ["Banana", "Orange"];
// * `push()`
fruits.push("Apple"); // Adds "Apple" to the end of the array
console.log(fruits); // Output: ["Banana", "Orange", "Apple"]
// * `pop()`
fruits.pop(); // Removes the last element ("Apple") from the array
console.log(fruits); // Output: ["Banana", "Orange"]
// * `shift()`
fruits.shift(); // Removes the first element ("Banana") from the array
console.log(fruits); // Output: ["Orange"]
// * `unshift()`
fruits.unshift("Mango"); // Adds "Mango" to the beginning of the array
console.log(fruits); // Output: ["Mango", "Orange"]
//Modifying Arrays
let numbers = [1, 2, 3, 4, 5];
// * `splice()`
numbers.splice(2, 1, 6); // Removes 2 elements at index 2 and adds 6    
console.log(numbers); // Output: [1, 2, 6, 4, 5]
// * `slice()`
let slicedNumbers = numbers.slice(1, 4); // Creates a new array with elements from index 1 to 3
console.log(slicedNumbers); // Output: [2, 6, 4]
// * `sort()`
numbers.sort(); // Sorts the array in ascending order
console.log(numbers); // Output: [1, 2, 4, 5, 6]

//Iteration & Transformation
// * `forEach()`
let num = [1, 2, 3, 4, 5];
num.forEach((number) => {
  console.log(number * 2); // Output: 2, 4, 6, 8, 10
});
// * `map()`
let squaredNumbers = num.map((number) => number * number);
console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]
// * `filter()`
let evenNumbers = num.filter((number) => number % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]
// * `find()`
let firstEvenNumber = num.find((number) => number % 2 === 0);
console.log(firstEvenNumber); // Output: 2
// * `reduce()`
let sum = num.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); // Output: 15        
