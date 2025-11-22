const grandFther = document.getElementById('grand-fther');
const images = [

    'assets/B.jpeg',
    'assets/C.jpeg',
    'assets/A.jpeg',
    'assets/D.jpeg',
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
(function () {
    emailjs.init("dJy5lcU5bQFdS0xEb"); // 🔑 Your Public Key
})();

document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    // Send form data using EmailJS
    emailjs.sendForm("service_nu2j1lj", "template_np72a7t", this)
        .then(function () {
            alert("✅ Message sent successfully! Check your Gmail inbox.");
        }, function (error) {
            alert("❌ Failed to send message. Please try again.\nError: " + JSON.stringify(error));
        });
});