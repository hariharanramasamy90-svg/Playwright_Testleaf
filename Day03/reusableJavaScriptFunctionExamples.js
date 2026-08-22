//Reusable JavaScript Function Examples

//1. Mutable Example
function addIetmMutable(arr, item)
{
    arr.push(item);
    return arr;;
}

let myArray = [1, 2, 3];
console.log(addIetmMutable(myArray, 4));
console.log(myArray);

//2. Immutable Example
function addItemImmutable(arr, item)
{
    return [...arr, item];
}

let numArray = [1, 2, 3];
console.log(addItemImmutable(numArray, 4));
console.log(numArray);

//3. Reusable Utility Function
function updateUserProfile(user, updates) {
  return { ...user, ...updates }; // immutable merge
}

const user = { name: "Yogesh", role: "Tester" };
const updatedUser = updateUserProfile(user, { name: "Hariharan" });
const updatedUser2 = updateUserProfile(user, { role: "Developer" });

console.log(updatedUser); // { name: "Hariharan", role: "Tester" }
console.log(updatedUser2); // { name: "Yogesh", role: "Developer" }
console.log(user); // { name: "Yogesh", role: "Tester" }


// Key Takeaways
// Mutable operations are faster but risk unintended side effects.

// Immutable operations are safer and easier to debug.

// Reusable functions help maintain clean, predictable code — especially in frameworks like React or Node.js.