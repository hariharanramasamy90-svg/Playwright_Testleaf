// 5. call back function
function recommendedMovies(){
console.log("Movie list is created based on user history")
}
function userWatchHistory(){
console.log("Track's the user watch history --> lanuage,genre,cast,crew")
}
function aiRecommendation(){
    console.log("optimized recommendation")
}
function profileLogin(user,history,suggestion)// These passed-in functions are called callbacks because they are “called back” inside the parent function.
{
    console.log(user+" is logged in")
    history()
    suggestion()
}
profileLogin("Yogesh",userWatchHistory,recommendedMovies)//Caller line 
// profileLogin(user, history, suggestion) → takes three parameters:
// user → a string (username).
// history → a function reference.
// suggestion → another function reference.

// 6.async function
async function  getText()//Declaring a function with async means it always returns a Promise.
{
  return "playwright"//Even though you just return "playwright", JavaScript wraps it in a Promise:
}
console.log(getText());
//PromiseStatement : 1)pending 2)fulfilled 3)rejected
//Promise {[[PromiseState]]: 'fulfilled', [[PromiseResult]]: 'playwright'}
async function resolver(){
   const text= await getText()//await pauses execution until the Promise returned by getText() is resolved.
   console.log(text)
}
resolver()
