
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






async function getUsers() {
    const loadingMessage = document.getElementById("loading-message");
    const errorMessage = document.getElementById("error-message");
    const userContainer = document.getElementById("user-container");

    // Periksa elemen HTML
    if (!loadingMessage || !errorMessage || !userContainer) {
        alert(
            "ID HTML tidak cocok!\n" +
            "Loading: " + !!loadingMessage + "\n" +
            "Error: " + !!errorMessage + "\n" +
            "Container: " + !!userContainer
        );
        return;
    }

    try {
        loadingMessage.textContent = "Menghubungkan ke API...";
        errorMessage.textContent = "";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const users = await response.json();

        userContainer.innerHTML = "";

        users.forEach(function(user) {
            userContainer.innerHTML += `
                <div class="user-card">
                    <div class="user-avatar">👤</div>
                    <h3>${user.name}</h3>
                    <p><strong>Username:</strong> ${user.username}</p>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Company:</strong> ${user.company.name}</p>
                    <p><strong>Website:</strong> ${user.website}</p>
                </div>
            `;
        });

        loadingMessage.textContent = "Berhasil memuat " + users.length + " pengguna!";

    } catch (error) {
        loadingMessage.textContent = "";
        errorMessage.textContent = "Gagal memuat data: " + error.message;
    }
}

getUsers();
