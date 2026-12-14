// ===== API base URL =====
// Opened from Vercel  -> use Vercel's own serverless API (/api/...)
// Opened locally      -> use the local Express server (localhost:5000)
// Opened from AWS EC2 (public IP or *.amazonaws.com) -> same server (/api/...)
// Opened from anywhere else (Hostless) -> use the Hostless backend
const HOSTLESS_API_URL = "https://stutentclub.hostless.app";
const LOCAL_API_URL = "http://localhost:5000";

function getApiBaseUrl() {
    const { protocol, hostname, port } = window.location;

    const isLocal =
        protocol === "file:" ||
        hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        ["5500", "5501", "8000", "8080", "5173"].includes(port);
    if (isLocal) return LOCAL_API_URL;

    if (hostname.endsWith(".vercel.app")) return "/api";

    const isAws =
        hostname.endsWith(".amazonaws.com") ||
        /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname); // EC2 public IP like 3.120.45.10
    if (isAws) return "/api";

    return HOSTLESS_API_URL;
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    const closeMenu = () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("show")) {
            closeMenu();
            menuToggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (
            navLinks.classList.contains("show") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });
}


const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        // Check form validity
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Get form data
        const formData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            subject: document.getElementById("subject").value.trim(),
            message: document.getElementById("message").value.trim()
        };

        const submitButton = contactForm.querySelector('button[type="submit"]');

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
            formFeedback.textContent = "";
            formFeedback.className = "";

            // Pick the backend based on where the page was opened from
            const apiEndpoint = getApiBaseUrl() + "/message/create";

            const response = await fetch(apiEndpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to send message.");
            }

            // Success
            formFeedback.className = "is-success";
            formFeedback.textContent =
                `Thank you, ${formData.name}! Your message has been sent successfully.`;

            contactForm.reset();

        } catch (error) {
            // Error
            formFeedback.className = "is-error";
            formFeedback.textContent =
                error.message === "Failed to fetch"
                    ? "Cannot connect to the server. Please try again later."
                    : error.message;

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }
    });
}
