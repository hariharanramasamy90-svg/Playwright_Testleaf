// Function to simulate browser launch using if-else

    function launchBrowser(browserName) {
        if (browserName === "Chrome") {
            console.log("Launching Google Chrome...");
        } else if (browserName === "Firefox") {
            console.log("Launching Mozilla Firefox...");
        } else if (browserName === "Safari") {
            console.log("Launching Apple Safari...");
        } else {
            console.log("Browser not supported.");
        }
    }

   // Function to simulate running tests using switch   
   function runTests(testType) {
        switch (testType) {
            case "unit":
                console.log("Running unit tests...");
                break;
            case "integration":
                console.log("Running integration tests...");
                break;
            case "e2e":
                console.log("Running end-to-end tests...");
                break;
            default:
                console.log("Test type not supported.");
                break;
        }
    }

    // Declare and initialize variables
let browserName = "Safari";
let testType = "unit";

// Call the functions
launchBrowser(browserName);
runTests(testType);