const carouseles = document.querySelectorAll(".carousel");

carouseles.forEach(carousel => {

    let slides = carousel.querySelectorAll(".slide");
    let prev = carousel.querySelector(".prev");
    let next = carousel.querySelector(".next");
    let dotsContainer = carousel.querySelector(".dots");

    let index = 0;
    let interval;

    // Crear dots
    slides.forEach((_, i) => {

        let dot = document.createElement("span");

        dot.addEventListener("click", () => {
            showSlide(i);
            resetAuto();
        });

        dotsContainer.appendChild(dot);
    });

    let dots = dotsContainer.querySelectorAll("span");

    function showSlide(i) {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        slides[i].classList.add("active");
        dots[i].classList.add("active");

        index = i;
    }

    // NEXT
    next.addEventListener("click", () => {

        index = (index + 1) % slides.length;

        showSlide(index);

        resetAuto();
    });

    // PREV
    prev.addEventListener("click", () => {

        index = (index - 1 + slides.length) % slides.length;

        showSlide(index);

        resetAuto();
    });

    // AUTO
    function autoSlide() {

        index = (index + 1) % slides.length;

        showSlide(index);
    }

    function startAuto() {

        interval = setInterval(autoSlide, 4000);
    }

    function resetAuto() {

        clearInterval(interval);

        startAuto();
    }

    // INIT
    showSlide(0);

    startAuto();

});

const serviciosCarouselTrack =
    document.querySelector(".ServiciosCarousel-track");

if (serviciosCarouselTrack) {

    const serviciosCarouselCards =
        document.querySelectorAll(".ServiciosCarousel-card");

    const serviciosCarouselNext =
        document.querySelector(".ServiciosCarousel-next");

    const serviciosCarouselPrev =
        document.querySelector(".ServiciosCarousel-prev");

    let serviciosCarouselIndex = 0;

    const totalSlides =
        serviciosCarouselCards.length;

    /* MOVER */

    function moverServiciosCarousel() {

        serviciosCarouselTrack.style.transform =
            `translateX(-${serviciosCarouselIndex * 25}%)`;
    }

    /* NEXT */

    serviciosCarouselNext.addEventListener("click", () => {

        serviciosCarouselIndex++;

        /* SI LLEGA AL FINAL REGRESA */

        if (serviciosCarouselIndex > totalSlides - 4) {

            serviciosCarouselIndex = 0;
        }

        moverServiciosCarousel();
    });

    /* PREV */

    serviciosCarouselPrev.addEventListener("click", () => {

        if (serviciosCarouselIndex <= 0) {

            serviciosCarouselIndex = totalSlides - 4;

        } else {

            serviciosCarouselIndex--;
        }

        moverServiciosCarousel();
    });

    /* AUTO */

    function autoServiciosCarousel() {

        serviciosCarouselIndex++;

        if (serviciosCarouselIndex > totalSlides - 4) {

            serviciosCarouselIndex = 0;
        }

        moverServiciosCarousel();
    }

    setInterval(autoServiciosCarousel, 4000);

}


const cards = document.querySelectorAll(".ServiciosCarousel-card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        document.getElementById("mainPage")
            .style.display = "none";

        document.getElementById("dispositivosPage")
            .classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


document.querySelector(".volver")
    .addEventListener("click", () => {

        document.getElementById("mainPage")
            .style.display = "block";

        document.getElementById("dispositivosPage")
            .classList.remove("active");

        document.body.style.overflow = "auto";

    });