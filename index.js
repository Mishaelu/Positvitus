const viewMoreButton = document.querySelector('.view-more-button');

document.addEventListener('click', () => {

});

const testimonialCard = document.querySelector('.comment');
const scrollAmount = testimonialCard.offsetWidth + 20;

document.getElementById('arrow-left').addEventListener('click', () => {
    testimonialCard.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});

document.querySelector('#arrow-right').addEventListener('click', () => {
    testimonialCard.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

// MOBILE NAVIGATION JS
const mobileLinks = document.querySelector('#mobile-links');
const hamburger = document.querySelector('#hamburger');
function showSideBar() {
    mobileLinks.style.display = 'flex';
}

const closeBtn = document.querySelector('#close-btn');
closeBtn.addEventListener('click', () => {
    mobileLinks.style.display = 'none';
})

hamburger.addEventListener('click', showSideBar);


// CAROUSEL JS


const carousel = document.querySelector('.');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');
let scrollWidth = 0;
const cardWidth = 270;

next.addEventListener('click', () => {
    carousel.scrollBy({ left: cardWidth, behavior: "smooth" });
});

prev.addEventListener('click', () => {
    carousel.scrollBy({ left: -cardWidth, behavior: "smooth" });
});