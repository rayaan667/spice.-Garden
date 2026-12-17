
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// WhatsApp ordering
// Replace this demo number with the restaurant owner's number.
const restaurantNumber = "6385159447";

document.querySelectorAll(".order-btn").forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();

        const foodName = button.dataset.food;

        const message = "Hi! I would like to order " + foodName + ".";

        const whatsappURL =
            "https://wa.me/" + restaurantNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
});
