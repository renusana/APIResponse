// Function to log errors to console and LocalStorage
function logError(message) {
    console.error("API Error Logged:", message);
    const errors = JSON.parse(localStorage.getItem("apiErrors")) || [];
    errors.push({ message, time: new Date().toLocaleString() });
    localStorage.setItem("apiErrors", JSON.stringify(errors));
    displayLogs();
}

// Function to log successful responses
function logSuccess(response) {
    console.log("API Success:", response);
    const successes = JSON.parse(localStorage.getItem("apiSuccess")) || [];
    successes.push({ response, time: new Date().toLocaleString() });
    localStorage.setItem("apiSuccess", JSON.stringify(successes));
    displayLogs();
}

// Function to display stored logs
function displayLogs() {
    const errors = JSON.parse(localStorage.getItem("apiErrors")) || [];
    const successes = JSON.parse(localStorage.getItem("apiSuccess")) || [];
    const logOutput = document.getElementById("logOutput");

    logOutput.textContent = JSON.stringify({ errors, successes }, null, 2);
}

// Simulate API fetch with error handling
document.getElementById("fetchDataBtn").addEventListener("click", async () => {
    const output = document.getElementById("output");
    output.textContent = "Fetching API data...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        output.textContent = JSON.stringify(data, null, 2);
        logSuccess(data);
    } catch (error) {
        output.textContent = "Error fetching data. Check console and logs.";
        logError(error.message);
    }
});

// Load logs on page load
window.onload = displayLogs;
