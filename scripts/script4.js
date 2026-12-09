// Select the hero greeting element
const heroGreeting = document.getElementById("heroGreeting");

// Get current hour
const hour = new Date().getHours();

// Display greeting based on time
if (hour < 12) {
    heroGreeting.textContent = "Good Morning! ";
}
else if (hour < 17) {
    heroGreeting.textContent = "Good Afternoon! ";
}
else {
    heroGreeting.textContent = "Good Evening! ";
}