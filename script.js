// Function to check if an element is in the viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Function to handle the scroll animation
function handleScrollAnimation() {
    const animatedElements = document.querySelectorAll('.card-animation, .step-animation');

    animatedElements.forEach(el => {
        // Check if the element's top is visible on the screen (with a small offset)
        const topOffset = 100; // Trigger 100px before it fully enters the viewport
        const rect = el.getBoundingClientRect();

        if (rect.top < window.innerHeight - topOffset && rect.bottom > 0) {
            el.classList.add('is-visible');
        } else {
            // Optional: Remove class if you want the animation to repeat on scrolling back up
            // el.classList.remove('is-visible'); 
        }
    });
}

// Attach the animation function to the scroll event
window.addEventListener('scroll', handleScrollAnimation);

// Run the function once on load to catch elements already in view
document.addEventListener('DOMContentLoaded', handleScrollAnimation);

// Optional: Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});