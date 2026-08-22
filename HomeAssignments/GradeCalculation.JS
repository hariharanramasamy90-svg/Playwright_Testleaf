// Function to evaluate student's grade using switch    

function evaluateGrade(grade) {
    switch (true) {
        case (score >= 90):
            return "Grade A";
        case (score >= 80):
            return "Grade B";
        case (score >= 70):
            return "Grade C";
        case (score > 0):
      return "Grade D";
     case (score === 0):
      return "No Attempt";
    default:
      return "Invalid Score";
    }
}

//Declare and initialize variable
let score = 20;

// Call the function and print the result
console.log("Student Score:", score);
console.log("Result:", evaluateGrade(score));