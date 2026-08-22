// Task 1: Function Declaration

function userProfile(name) {
    console.log("User Name:", name);
}

// Task 2: Arrow Function
const doubleNumber = (num) => num * 2;
console.log("Double of 5 is:", doubleNumber(5));

// Task 3: Anonymous Function with setTimeout
setTimeout(function () {
  console.log("This message is delayed by 2 seconds");
}, 2000);

// Task 4: Callback Function
function fetchData(callback) {
    setTimeout(() => {
        const data = {name: "John Doe", age: 30};
        callback(data);
    }, 1000);
}

// Call the functions
userProfile("Hariharan"); // Task 1
console.log("Double of 10 is:", doubleNumber(10)); // Task 2

// Task 4: Call getUserData with a callback
fetchData(function (user) {
  console.log("User Name:", user.name);
  console.log("User Age:", user.age);
});