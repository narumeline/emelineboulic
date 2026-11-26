/**
 * Slideshow de l'ordinateur (styles : components/pc-mockup.css)
 * Chaque page défile (@keyframes scrollDown) pendant toute la durée de son affichage.
 * @param {String} selector sélecteur CSS des slides (ex. ".pc-slide")
 * @param {Number} time durée d'affichage d'une slide, en millisecondes
 */
function initSlideshowLabtop(selector = '.pc-slide', time = 12000) {
    const slides = document.querySelectorAll(selector);
    if (slides.length === 0) return;

    const duration = time / 1000;
    let current = 0;

    function play(slide) {
        slide.style.animation = 'none';
        slide.offsetHeight; // force reflow pour relancer l'animation
        slide.classList.add('active');
        slide.style.animation = `scrollDown ${duration}s linear forwards`;
    }

    play(slides[current]); // la 1re slide a la même durée que les suivantes
    if (slides.length === 1) return;

    setInterval(() => {
        const previous = slides[current];
        previous.classList.remove('active');
        // on remet la slide en haut une fois le fondu terminé (0.8s dans le CSS)
        setTimeout(() => {
            previous.style.animation = 'none';
            previous.style.transform = 'translateY(0)';
        }, 800);

        current = (current + 1) % slides.length;
        play(slides[current]);
    }, time);
}