// =========================================
// HADESE - MAIN JS
// =========================================

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");

let currentSlide = 0;
let sliderTimer;


// نمایش اسلاید
function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
}


// اسلاید بعدی
function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}


// اسلاید قبلی
function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}


// دکمه بعدی
nextButton.addEventListener("click", () => {

    nextSlide();
    restartSlider();

});


// دکمه قبلی
prevButton.addEventListener("click", () => {

    previousSlide();
    restartSlider();

});


// دکمه‌های پایین
dots.forEach(dot => {

    dot.addEventListener("click", () => {

        const index =
            Number(dot.dataset.slide);

        showSlide(index);

        restartSlider();

    });

});


// شروع اسلایدر
function startSlider() {

    sliderTimer = setInterval(() => {

        nextSlide();

    }, 5000);

}


// شروع مجدد
function restartSlider() {

    clearInterval(sliderTimer);

    startSlider();

}


if (slides.length > 0) {
    startSlider();
}

