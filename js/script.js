// Smooth scroll (only if button exists)
const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        document.getElementById("destinations").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Dynamic navbar active-link handling for multi-page navigation
function getCurrentPageName() {
    const fileName = window.location.pathname.split("/").pop().toLowerCase();
    return fileName || "index.html";
}

function applyActiveNavLink() {
    const currentPage = getCurrentPageName();
    const navLinks = document.querySelectorAll(".nav-links a[href]");

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#")) return;

        const linkPage = new URL(href, window.location.href)
            .pathname
            .split("/")
            .pop()
            .toLowerCase() || "index.html";

        const isActive = linkPage === currentPage;
        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

const LOGIN_STORAGE_KEY = "exploreKarnatakaLoggedIn";
let pendingBookingAction = null;

function isLoggedIn() {
    return localStorage.getItem(LOGIN_STORAGE_KEY) === "true";
}

function createLoginModal() {
    if (document.getElementById("login-modal-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "login-modal-overlay";
    overlay.className = "login-modal-overlay";
    overlay.innerHTML = `
        <div class="login-modal-card" role="dialog" aria-modal="true" aria-labelledby="loginModalTitle">
            <button class="login-modal-close" type="button" aria-label="Close login popup">&times;</button>
            <h3 id="loginModalTitle">Login To Continue Booking</h3>
            <p>Sign in once to complete your booking quickly.</p>
            <form id="login-modal-form">
                <label for="modal-email">Email</label>
                <input id="modal-email" type="email" placeholder="you@example.com" required>
                <label for="modal-password">Password</label>
                <input id="modal-password" type="password" placeholder="Enter password" required>
                <label class="login-modal-remember">
                    <input id="modal-remember" type="checkbox">
                    Remember me
                </label>
                <button type="submit" class="login-modal-btn">Login & Continue</button>
                <div id="login-modal-msg" class="login-modal-msg" aria-live="polite"></div>
            </form>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener("click", (event) => {
        if (event.target.id === "login-modal-overlay" || event.target.classList.contains("login-modal-close")) {
            overlay.classList.remove("active");
        }
    });

    const modalForm = overlay.querySelector("#login-modal-form");
    const modalMessage = overlay.querySelector("#login-modal-msg");

    modalForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = overlay.querySelector("#modal-email").value.trim();
        const password = overlay.querySelector("#modal-password").value.trim();

        if (!email || !password) {
            modalMessage.textContent = "Please enter email and password.";
            modalMessage.classList.add("show");
            return;
        }

        localStorage.setItem(LOGIN_STORAGE_KEY, "true");
        modalMessage.textContent = "Welcome back! Continuing your booking...";
        modalMessage.classList.add("show");

        setTimeout(() => {
            overlay.classList.remove("active");

            if (typeof pendingBookingAction === "function") {
                const resumeAction = pendingBookingAction;
                pendingBookingAction = null;
                resumeAction();
            }
        }, 280);
    });
}

function showLoginModal(onSuccessAction) {
    createLoginModal();
    pendingBookingAction = onSuccessAction || null;

    const overlay = document.getElementById("login-modal-overlay");
    const form = document.getElementById("login-modal-form");
    const message = document.getElementById("login-modal-msg");

    if (form) form.reset();
    if (message) {
        message.textContent = "";
        message.classList.remove("show");
    }
    if (overlay) overlay.classList.add("active");
}

function initBookingLoginGuard() {
    document.addEventListener("click", (event) => {
        const trigger = event.target.closest(".book-now, [data-booking-url]");
        if (!trigger) return;
        const targetUrl = trigger.getAttribute("data-booking-url") || trigger.getAttribute("href");

        if (isLoggedIn()) {
            if (targetUrl && trigger.tagName !== "A") {
                window.location.href = targetUrl;
            }
            return;
        }

        event.preventDefault();

        showLoginModal(() => {
            if (targetUrl) {
                window.location.href = targetUrl;
            }
        });
    });

    document.addEventListener("submit", (event) => {
        const bookingForm = event.target.closest("form[data-booking-form]");
        if (!bookingForm) return;
        if (isLoggedIn()) return;

        event.preventDefault();
        showLoginModal(() => bookingForm.requestSubmit());
    });
}

document.addEventListener("DOMContentLoaded", () => {
    applyActiveNavLink();
    initBookingLoginGuard();
});

// Contact form validation
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            formMessage.style.color = "red";
            formMessage.textContent = "Please fill all fields.";
        } else {
            formMessage.style.color = "green";
            formMessage.textContent = "Message sent successfully!";
            form.reset();
        }
    });
}
// Intersection Observer for cards
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    observer.observe(card);
});
const hero = document.querySelector(".hero");

window.addEventListener("load", () => {
    if (!hero) return;

    hero.style.opacity = "0";
    hero.style.transform = "translateY(30px)";
    hero.style.transition = "all 1s ease";

    setTimeout(() => {
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
    }, 200);
});
function openDestination(place) {
    window.location.href = `destination.html?place=${place}`;
}
// Destination Data
const destinations = {
    mysore: {
        title: "Mysore",
        description: "Mysore is famous for its palace, culture, and heritage.",
        image: "images/mysore.jpg",
        slots: ["10 July 2026", "15 July 2026", "22 July 2026"]
    },
    hampi: {
        title: "Hampi",
        description: "Hampi is a UNESCO heritage site with ancient ruins.",
        image: "images/hampi.jpg",
        slots: ["5 August 2026", "18 August 2026"]
    },
    coorg: {
        title: "Coorg",
        description: "Coorg is known for hills and coffee plantations.",
        image: "images/coorg.jpg",
        slots: ["12 September 2026", "25 September 2026"]
    }
};
function showBookingForm(selectedSlot) {

    const booking = document.getElementById("bookingSection");

    booking.innerHTML = `
        <h3>Book Trip for ${selectedSlot}</h3>
        <form id="bookingForm" data-booking-form>
            <input type="text" id="userName" placeholder="Your Name" required>
            <input type="tel" id="userPhone" placeholder="Your Phone Number" required>
            <button type="submit">Confirm Booking</button>
        </form>
        <p id="bookingMessage"></p>
    `;

    const form = document.getElementById("bookingForm");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        if (typeof isLoggedIn === "function" && !isLoggedIn()) {
            return;
        }

        const name = document.getElementById("userName").value.trim();
        const phone = document.getElementById("userPhone").value.trim();
        const message = document.getElementById("bookingMessage");

        if (name === "" || phone === "") {
            message.style.color = "red";
            message.textContent = "Please fill all details.";
        } else {
            message.style.color = "green";
            message.textContent = "Booking confirmed successfully!";
            form.reset();
        }
    });
}
const params = new URLSearchParams(window.location.search);
const place = params.get("place");

if (place && destinations[place]) {

    const data = destinations[place];

    const content = document.getElementById("destinationContent");
    const booking = document.getElementById("bookingSection");

    content.innerHTML = `
        <h2>${data.title}</h2>
        <img src="${data.image}" style="width:100%; max-width:600px; margin:20px 0;">
        <p>${data.description}</p>
        <h3>Available Trip Slots</h3>
    `;

    data.slots.forEach(slot => {
        const button = document.createElement("button");
        button.textContent = slot;
        button.style.margin = "10px";
        button.onclick = () => showBookingForm(slot);
        booking.appendChild(button);
    });
}
window.addEventListener("scroll", function () {
    const header = document.querySelector(".main-header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
// HERO SLIDER
const slides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;

function showNextSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}

if (slides.length > 0) {
    setInterval(showNextSlide, 5000);
}
function searchPlace() {
    const input = document.getElementById("searchInput").value.toLowerCase().trim();

    const destinations = {
        "coorg": "coorg-trek.html",
        "hampi": "treks.html",
        "mysore": "treks.html"
    };

    if (destinations[input]) {
        window.location.href = destinations[input];
    } else {
        showSearchError(input);
    }
}
function showSearchError(place) {
    const existing = document.getElementById("search-error-card");
    if (existing) existing.remove();

    const card = document.createElement("div");
    card.id = "search-error-card";
    card.className = "search-error-card";

    card.innerHTML = `
        <h3>Oops 😕</h3>
        <p>Sorry, we have not started "${place}" yet.</p>
        <p>Please explore other destinations.</p>
    `;

    document.body.appendChild(card);

    setTimeout(() => {
        card.remove();
    }, 3000);
function openCoorg() {
    const section = document.getElementById("coorgDetail");
    section.style.display = "block";
    section.scrollIntoView({ behavior: "smooth" });
    }
}

function openCoorg() {
    const section = document.getElementById("coorgDetail");
    section.style.display = "block";

    section.scrollIntoView({
        behavior: "smooth"
    });
}

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("bookName").value.trim();
        const date = document.getElementById("bookDate").value;
        const message = document.getElementById("bookingMessage");

        if (name === "" || date === "") {
            message.style.color = "red";
            message.textContent = "Please fill all details.";
            return;
        }

        message.style.color = "green";
        message.textContent = "Booking Successful! We will contact you soon.";

        bookingForm.reset();
    });
}
