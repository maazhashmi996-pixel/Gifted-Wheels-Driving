const grandFther = document.getElementById('grand-fther');
const images = [
    'assets/A.jpeg',
    'assets/B.jpeg',
    'assets/C.jpeg',
    'wordpress-923188_1280.jpeg'
];
let currentIndex = 0;

function changeBackground() {
    currentIndex = (currentIndex + 1) % images.length;
    grandFther.style.backgroundImage = `url('${images[currentIndex]}')`;
}

// Set initial image explicitly
grandFther.style.backgroundImage = `url('${images[0]}')`;

// Change background every 5 seconds
setInterval(changeBackground, 5000);

// main navbar button

///Service Animation


document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const cards = document.querySelectorAll('.service-card');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(cards).indexOf(entry.target);
                entry.target.style.transitionDelay = `${index * 0.2}s`;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));
});


//About Section

// Scroll reveal animation
const scrollElements = document.querySelectorAll(".animate-on-scroll");

const elementInView = (el, offset = 100) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) - offset
    );
};

const displayScrollElement = (el) => {
    el.classList.add("visible");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el)) {
            displayScrollElement(el);
        }
    });
};

window.addEventListener("scroll", () => {
    handleScrollAnimation();
});


//Contact Form

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = encodeURIComponent(document.getElementById('name').value.trim());
    const email = encodeURIComponent(document.getElementById('email').value.trim());
    const location = encodeURIComponent(document.getElementById('location').value.trim());
    const phone = encodeURIComponent(document.getElementById('phone').value.trim());
    const message = encodeURIComponent(document.getElementById('message').value.trim());

    if (!name || !email || !location || !phone || !message) {
        alert('Please fill all fields.');
        return;
    }

    // Compose WhatsApp message
    const fullMessage = `Name: ${name}%0AEmail: ${email}%0ALocation: ${location}%0APhone: ${phone}%0AMessage: ${message}`;

    const yourWhatsAppNumber = "12144941949";  // **Change this** to your number (country code + number, no + sign)
    const whatsappLink = `https://wa.me/${yourWhatsAppNumber}?text=${fullMessage}`;

    window.open(whatsappLink, '_blank');
});
