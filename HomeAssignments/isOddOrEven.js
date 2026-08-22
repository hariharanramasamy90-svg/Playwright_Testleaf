// Function to check if a number is Odd or Even

function isOddOrEven(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

// Declare and initialize a variable
let myNumber = 8;

// Call the function and print the result
console.log("The number is:", myNumber);
console.log("Result:", isOddOrEven(myNumber));