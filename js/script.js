// Create floating hearts for Part 1
const heartsContainer = document.querySelector('.hearts');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.width = heart.style.height = (10 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Generate hearts continuously
setInterval(createHeart, 300);

// Section 1 typing effect
const heading = "I'm so happy to have you ❤️";
const typingHeading = document.getElementById("typing-heading");
let index = 0;

function type() {
    if (index < heading.length) {
        typingHeading.innerHTML += heading.charAt(index);
        index++;
        setTimeout(type, 100); // typing speed
    }
}

window.onload = function () {
    type();

    // Hearts animation
    const heartsContainer = document.querySelector('.hearts');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = 4 + Math.random() * 4 + 's';
        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 8000);
    }, 500);
};

