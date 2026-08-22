// Function to check if a number is Positive, Negative, or Zero
function checkNumberType(number) {
  if (number > 0) {
    return "Positive";
  } else if (number < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

// Declare and initialize a variable
let myNumber = 0;

// Call the function and print the result
console.log("The number is:", myNumber);
console.log("Result:", checkNumberType(myNumber));