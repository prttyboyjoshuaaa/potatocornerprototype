window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', function() {
  navLinks.classList.toggle('show');
  hamburger.classList.toggle('active');
});

document.addEventListener('click', function(event) {
  const isClickInsideNav = navLinks.contains(event.target);
  const isClickOnHamburger = hamburger.contains(event.target);
  
  if (!isClickInsideNav && !isClickOnHamburger && navLinks.classList.contains('show')) {
    navLinks.classList.remove('show');
    hamburger.classList.remove('active');
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', function() {
    navLinks.classList.remove('show');
    hamburger.classList.remove('active');
  });
});