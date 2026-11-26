/**
 * Slideshow du téléphone (styles : components/phone-mockup.css)
 * @param {String} selector sélecteur CSS des slides (ex. ".phone-slide")
 * @param {Number} time durée d'affichage d'une slide, en millisecondes
 */
function initSlideshowPhone(selector = '.phone-slide', time = 2500) {
    const slides = document.querySelectorAll(selector);
    if (slides.length < 2) return;
    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, time);
}