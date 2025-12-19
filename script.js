/* ================= HAMBURGER MENU ================= */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("show");
        hamburger.classList.toggle("active");
    });
}

/* ================= FADE-IN ON SCROLL ================= */
const fadeSections = document.querySelectorAll(".fade-section");

const fadeObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.15 }
);

fadeSections.forEach(section => fadeObserver.observe(section));

/* ================= BUTTON RIPPLE EFFECT ================= */
document.addEventListener("click", function (e) {
    const target = e.target.closest(".ripple");
    if (!target) return;

    const circle = document.createElement("span");
    const diameter = Math.max(target.clientWidth, target.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - target.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - target.getBoundingClientRect().top - radius}px`;
    circle.classList.add("ripple-effect");

    const ripple = target.querySelector(".ripple-effect");
    if (ripple) ripple.remove();

    target.appendChild(circle);
});

/* ================= WHATSAPP & EMAIL BOOKING ================= */
const whatsappButtons = document.querySelectorAll(".whatsapp-btn");
const emailButtons = document.querySelectorAll(".email-btn");

const WHATSAPP_NUMBER = "919958792286";
const EMAIL = "animesansaryt@gmail.com";

/* Collect Service Data */
function getServiceData(button) {
    const card = button.closest(".service-card");
    if (!card) return null;

    const qtyInput = card.querySelector(".qty");
    const name = qtyInput.dataset.name;
    const price = qtyInput.dataset.price;
    const qty = qtyInput.value || 1;

    return {
        name,
        price,
        qty,
        total: price * qty
    };
}

/* Build Message */
function buildMessage(service) {
    return `
Hello FitFlow Studio 👋

I want to book the following service:

📌 Service: ${service.name}
🔢 Sessions: ${service.qty}
💰 Price per Session: ₹${service.price}
✅ Total: ₹${service.total}

Please contact me with further details.
Thank you!
    `;
}

/* WhatsApp Click */
whatsappButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const service = getServiceData(btn);
        if (!service) return;

        const message = encodeURIComponent(buildMessage(service));
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        window.open(url, "_blank");
    });
});

/* Email Click */
emailButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const service = getServiceData(btn);
        if (!service) return;

        const subject = encodeURIComponent("Gym / Yoga Session Booking");
        const body = encodeURIComponent(buildMessage(service));
        const mailUrl = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
        window.location.href = mailUrl;
    });
});

/* ================= OPTIONAL: CLOSE MENU ON LINK CLICK ================= */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

/* ================= RIPPLE CSS (Injected) ================= */
const rippleStyle = document.createElement("style");
rippleStyle.innerHTML = `
.ripple-effect {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 600ms linear;
    background: rgba(255, 255, 255, 0.4);
    pointer-events: none;
}
@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;
document.head.appendChild(rippleStyle);

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
    const progress = (scrollTop / height) * 100;
    progressBar.style.width = progress + "%";
});

/* ===== MAGNETIC BUTTON EFFECT ===== */
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("mousemove", e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0,0)";
    });
});

/* ===== PAGE LOAD REVEAL ===== */
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});
