// ## ⏳ Promises

// * Promise Lifecycle
// * Pending
// * Fulfilled
// * Rejected
// * Promise Chaining
// * Error Handling
// * Cleanup using `finally()`

// Promises
// Lifecycle → A Promise starts in pending, then moves to either fulfilled or rejected.

// Pending → Waiting for the async task to finish (e.g., API call, file read).

// Fulfilled → Task completed successfully, resolve() was called.

// Rejected → Task failed, reject() was called.

// Promise Chaining → You can chain .then() calls to process results step by step.
fetchData()
  .then(res => process(res))
  .then(final => console.log(final))
  .catch(err => console.error(err));
// Error Handling → Use .catch() to handle rejections.

// Cleanup → Use .finally() for code that should run regardless of success or failure (like closing a DB connection).

// Async / Await
// Async Functions → Declared with async, always return a Promise.

// Await Keyword → Pauses execution until the Promise resolves.

// Promise Handling → Instead of chaining .then(), you can write linear code:
async function run() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (err) {
    console.error(err);
  } finally {
    console.log("Cleanup");
  }
}
// Sequential Execution → await makes async code look synchronous, easier to read.

// Error Handling → Wrap in try...catch.

// Readable Asynchronous Code → No “callback hell,” no deeply nested .then() chains.
async function run()
{
    try {
        const result = await verifyLogin("demosalesmanager", "crmsfa");
        console.log(result);
    }catch (error) {
        console.log(error);
    }finally {
        console.log("Cleanup");
    }
}

//Asynchronous Programming
// Event Loop Overview → JavaScript is single-threaded; the event loop manages async tasks by queuing callbacks (microtasks for Promises, macrotasks for timers).

// Non-Blocking Execution → Async operations don’t freeze the program; other code keeps running.

// API Calls → Fetching data from servers is async.

// Database Operations → Queries run in the background, results handled via Promises.

// File Processing → Reading/writing files is async to avoid blocking.

// Browser Automation → Tools like Playwright/Selenium rely heavily on async flows.

// Network Requests → Async ensures requests don’t block the UI or main thread.
//Reference image: c:\Users\dell\Downloads\Copilot_20260730_094744.png