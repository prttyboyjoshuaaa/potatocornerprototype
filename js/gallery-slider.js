const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;
const slideWidth = slides[0].offsetWidth + 32;

nextBtn.addEventListener("click", () => {
  index++;
  if (index > slides.length - 3) index = 0;
  track.style.transform = `translateX(-${index * slideWidth}px)`;
});

prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) index = slides.length - 3;
  track.style.transform = `translateX(-${index * slideWidth}px)`;
});
