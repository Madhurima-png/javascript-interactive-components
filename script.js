// Dark Mode
const toggleButton = document.getElementById("theme-toggle");

if (toggleButton) {
    toggleButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            toggleButton.textContent = "☀️ Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            toggleButton.textContent = "🌙 Dark Mode";
        }
    });

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        toggleButton.textContent = "☀️ Light Mode";
    }
}

// Back to Top Button
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("show");
    });
}
const slide = document.getElementById("slide");

if (slide) {
    const images = [
        "images/OIP (3).jpg",
        "images/123-min.webp",

    ];

    let currentIndex = 0;

    setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        slide.src = images[currentIndex];
    }, 3000);
}
const modal = document.getElementById("myModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

if (openModal && modal && closeModal) {

    openModal.addEventListener("click", () => {
        modal.style.display = "block";
    });

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
}
const contactForm = document.getElementById("contactForm");
const errorMessage = document.getElementById("errorMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        errorMessage.textContent = "";

        if (name.length < 3) {
            event.preventDefault();
            errorMessage.textContent = "Name must be at least 3 characters.";
            return;
        }

        if (!email.includes("@")) {
            event.preventDefault();
            errorMessage.textContent = "Please enter a valid email.";
            return;
        }

        if (message.length < 10) {
            event.preventDefault();
            errorMessage.textContent = "Message must be at least 10 characters.";
            return;
        }

        alert("Form submitted successfully!");
    });
}