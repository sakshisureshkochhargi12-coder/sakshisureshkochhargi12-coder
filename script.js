const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const revealItems = document.querySelectorAll('.reveal');

// Mobile navigation
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  });
});

// Header style and active section navigation
function updateNavigation() {
  header.classList.toggle('scrolled', window.scrollY > 20);

  let currentSection = 'home';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

// Reveal elements as they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

// Animate skill progress bars when skills become visible
const skillsSection = document.querySelector('#skills');
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.progress span').forEach((bar) => {
        bar.style.transition = 'width 1.2s ease';
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.25 });
skillObserver.observe(skillsSection);

// Demo contact form behavior
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('.form-status');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Message Ready';
  formStatus.textContent = 'Thanks! This demo form is ready to connect to your email or backend.';
  contactForm.reset();

  setTimeout(() => {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send Message <span aria-hidden="true">&rarr;</span>';
  }, 3000);
});

// Keep the footer year current
document.querySelector('#year').textContent = new Date().getFullYear();
