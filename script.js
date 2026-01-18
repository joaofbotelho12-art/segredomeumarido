// Countdown Timer
function startCountdown(duration, display) {
    let timer = duration, minutes, seconds;
    setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
            timer = duration; // Reset for demo purposes
        }
    }, 1000);
}

window.onload = function () {
    const nineteenMin = 60 * 19 + 46;
    const display = document.querySelector('#countdown');
    startCountdown(nineteenMin, display);
};


// Carousel Logic
const track = document.querySelector('.carousel-track');
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');

// Assuming images are loaded and tracking width is set.
// Simple switch for 2 items as requested (simple carousel)

// Get all slides as an array
const slides = Array.from(track.children);
let currentSlideIndex = 0;

function updateSlidePosition() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    // Set explicit height to track container to match slide
    const trackContainer = document.querySelector('.carousel-track-container');
    trackContainer.style.height = slides[0].getBoundingClientRect().height + 'px';

    slides.forEach((slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    });

    const amountToMove = slides[currentSlideIndex].style.left;
    track.style.transform = 'translateX(-' + amountToMove + ')';
}

// Initial positioning - use window 'load' to ensure images are ready
window.addEventListener('load', () => {
    updateSlidePosition();
    // Re-verify height after a short delay just in case of late layout shifts
    setTimeout(updateSlidePosition, 500);
});

window.addEventListener('resize', updateSlidePosition);


nextButton.addEventListener('click', () => {
    if (currentSlideIndex < slides.length - 1) {
        currentSlideIndex++;
    } else {
        currentSlideIndex = 0; // Loop back
    }
    updateSlidePosition();
});

prevButton.addEventListener('click', () => {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
    } else {
        currentSlideIndex = slides.length - 1; // Loop to end
    }
    updateSlidePosition();
});
