// Select the theme button
const themeButton = document.getElementById("themeToggle");

// Listen for button click
themeButton.addEventListener("click", function() {

    // Toggle dark mode
    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light";
    }
    else {
        themeButton.textContent = "Dark";
    }

});