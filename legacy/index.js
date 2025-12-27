// LANDING PAGE ANIMATION
var scene = document.getElementById("scene");
var parallaxInstance = new Parallax(scene);

var keys = [
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune"
];
var slider = new Swiper(".swiper-container", {
  // Optional parameters
  slidesPerView: "auto",
  spaceBetween: 150,
  centeredSlides: true,
  mousewheel: true,
  pagination: {
    el: ".planet-links",
    clickable: true,
    renderBullet: function (index, className) {
      return '<div class="' + className + '">' + keys[index] + "</div>";
    }
  }
});

slider.on("slideChange", function () {
  console.log("SLIDE CHANGED");
  // Animate OUT elements
  gsap.to(".slide-text span", 0.2, {
    x: "-100px"
  });
  gsap.to(".slide-number span", 0.2, {
    x: "-100px"
  });
  gsap.to(".slide-detail span", 0.5, {
    x: "-1000px"
  });
  gsap.to(".slide-detail-facts div", 0.5, {
    x: "-1000px"
  });
  gsap.to(".swiper-slide-active", 0.5, {
    scale: 0.85
  });
  gsap.to(".swiper-slide .slide-img", 1, {
    rotation: 20
  });
});

slider.on("slideChangeTransitionEnd", function () {
  // RESET ANIMATIONS
  gsap.to(".swiper-slide .slide-img", 1, {
    rotation: 10
  });

  gsap.to(".slide-text span", 0, {
    x: "100px"
  });
  gsap.to(".slide-text span", 0.2, {
    x: 0,
    delay: 0.1
  });

  gsap.to(".slide-number span", 0, {
    x: "100px"
  });
  gsap.to(".slide-number span", 0.2, {
    x: 0
  });

  gsap.to(".slide-detail span", 0.2, {
    x: 0
  });

  gsap.to(".slide-detail-facts div", 0.5, {
    x: 0
  });

  // LOGIC TO SHOW ACTIVE SLIDE CONTENT AND HIDE OTHERS
  var slides = document.querySelectorAll(".swiper-slide");
  var activeIndex = slider.activeIndex;

  slides.forEach(function (slide, index) {
    var text = slide.querySelector(".slide-text");
    var num = slide.querySelector(".slide-number");
    var detail = slide.querySelector(".slide-detail");
    var facts = slide.querySelector(".slide-detail-facts");

    if (index === activeIndex) {
      // Show active
      gsap.to(slide, 0.5, {
        scale: 1,
        ease: Power4.easeOut
      });
      if (text) gsap.to(text, 0, { autoAlpha: 1 });
      if (num) gsap.to(num, 0, { autoAlpha: 1 });
      if (detail) gsap.to(detail, 0, { autoAlpha: 1 });
      if (facts) gsap.to(facts, 0, { autoAlpha: 1 });
    } else {
      // Hide others
      if (text) gsap.to(text, 0, { autoAlpha: 0 });
      if (num) gsap.to(num, 0, { autoAlpha: 0 });
      if (detail) gsap.to(detail, 0, { autoAlpha: 0 });
      if (facts) gsap.to(facts, 0, { autoAlpha: 0 });
    }
  });
});

// Initial Animation Setup
gsap.to(".rockbg1", 2, {
  y: 12,
  repeat: -1,
  yoyo: true,
  delay: 0
});

gsap.to(".swiper-slide", 0, {
  scale: 0.85
});

gsap.to(".swiper-slide-active", 0, {
  scale: 1
});

// Hide non-active text initially - executed ONE TIME on load
var allSlides = document.querySelectorAll(".swiper-slide");
allSlides.forEach(function (slide) {
  if (!slide.classList.contains("swiper-slide-active")) {
    var text = slide.querySelector(".slide-text");
    var num = slide.querySelector(".slide-number");
    var detail = slide.querySelector(".slide-detail");
    var facts = slide.querySelector(".slide-detail-facts");

    if (text) gsap.set(text, { autoAlpha: 0 });
    if (num) gsap.set(num, { autoAlpha: 0 });
    if (detail) gsap.set(detail, { autoAlpha: 0 });
    if (facts) gsap.set(facts, { autoAlpha: 0 });
  }
});
