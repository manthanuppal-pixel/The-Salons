// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }

    // 2. Service Category Filter on services.html
    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCategories = document.querySelectorAll(".service-category");

    if (filterButtons.length > 0 && serviceCategories.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                // Update active button styling
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                // Show matching service tables and hide others
                for (let k = 0; k < serviceCategories.length; k++) {
                    const categoryBlock = serviceCategories[k];
                    const blockCategory = categoryBlock.getAttribute("data-category");

                    if (selectedCategory === "all" || blockCategory === selectedCategory) {
                        categoryBlock.classList.remove("hidden");
                    } else {
                        categoryBlock.classList.add("hidden");
                    }
                }
            });
        }
    }

    // 3. Contact Form Input Trim & Confirmation Message on contact.html
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function () {
            const nameInput = document.getElementById("client-name");
            const serviceInput = document.getElementById("client-service");

            if (nameInput && serviceInput) {
                const cleanName = nameInput.value.trim();
                const cleanService = serviceInput.value.trim();
                formFeedback.textContent = "Thank you, " + cleanName + ". Opening your email app for: " + cleanService + ".";
            }
        });
    }
});
