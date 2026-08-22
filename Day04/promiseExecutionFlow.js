console.log("Promise Execution Flow");//we can use async/await to write asynchronous code in a synchronous manner. It makes the code easier to read and understand, especially when dealing with multiple asynchronous operations.
//we can use "" or ''for string declaration in JS. Both are same. But we can use `` for string interpolation.
//Then the Promise constructor runs its executor function synchronously
const promise = new Promise((resolve) => {
  console.log('Inside Promise');
  resolve('Resolved'); //---> call back  registered
  //reject('Rejected'); //---> call back  registered
});

promise.then((res) => console.log(res));
 
console.log('End');

/*
Print's the output :  in Execution Order

Start
Inside Promise
End
Resolved
*/
//URL - https://leaftaps.com/opentaps/control/login Username: demosalesmanager Password: crmsfa
function verifyLogin(username, password) 
{
    return new Promise((resolve, reject) => {
        console.log("Authenticating...");
        setTimeout(() => {
            if (username === "demosalesmanager" && password === "crmsfa") {
                resolve("Login Successful");
            } else {
                reject("Invalid Credentials");
            }
        }, 2000);
});
}
verifyLogin("demosalesmanager", "crmsfa").then(result => console.log(result)).catch(error => console.log(error));

// function verifyLogin(username, password) {
//     return new Promise((resolve, reject) => {
//         console.log("Authenticating...");
//         setTimeout(() => {
//             if (username === "demosalesmanager" && password === "crmsfa") {
//                 resolve("Login Successful");
//             } else {
//                 reject("Invalid Credentials");
//             }
//         }, 2000);
//     });
// }

// verifyLogin("demosalesmanager", "crmsfa")
//     .then(result => console.log(result))
//     .catch(error => console.log(error));