// DARK MODE
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "☀️ Light Mode";
        } else {
            themeToggle.textContent = "🌙Dark Mode";
        }

    });
}


// CONTACT FORM
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const successMessage = document.querySelector("#success-message");

if (contactForm && nameInput && emailInput && messageInput && successMessage) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (name === "" || email === "" || message === "") {
            successMessage.textContent = "Please complete all fields.";
            return;
        }

        successMessage.textContent =
            `Halo, ${name}! Pesan Anda berhasil terkirim.`;

        contactForm.reset();

    });

}