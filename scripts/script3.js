const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {

    // Prevent page from reloading
    e.preventDefault();

    // Get input values and remove extra spaces
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const text = form.msg.value.trim();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Name validation
    if (name.length < 5) {
        msg.textContent = "Name must have at least 5 characters.";
        msg.style.color = "red";
    }

    // Email validation
    else if (!emailPattern.test(email)) {
        msg.textContent = "Enter a valid email address.";
        msg.style.color = "red";
    }

    // Message validation
    else if (text.length < 10) {
        msg.textContent = "Message must have at least 10 characters.";
        msg.style.color = "red";
    }

    // Successful validation
    else {
        msg.textContent = "Thank you, " + name + "! Your message is ready to send.";
        msg.style.color = "green";

        form.reset();
    }

});