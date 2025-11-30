const backToTopBtn = document.getElementById("backToTop");
const messengerBtn = document.getElementById("messengerBtn");
const storeLocatorBtn = document.getElementById("storeLocatorBtn");
const whatsShakingBtn = document.getElementById("whatsShakingBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
    messengerBtn.classList.add("show");
    storeLocatorBtn.classList.add("show");
    whatsShakingBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
    messengerBtn.classList.remove("show");
    storeLocatorBtn.classList.remove("show");
    whatsShakingBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});