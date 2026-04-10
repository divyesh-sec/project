const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const toTop = document.getElementById('toTop');
const revealEls = document.querySelectorAll('.reveal');
const contactForm = document.getElementById('contactForm');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
});

if (toTop) {
  toTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    const formMessage = document.getElementById('formMessage');

    if (!formMessage) return;

    if (!name || !email || !message) {
      formMessage.style.display = 'block';
      formMessage.className = 'form-message error';
      formMessage.innerText = 'Please fill all fields properly.';
      return;
    }

    formMessage.style.display = 'block';
    formMessage.className = 'form-message success';
    formMessage.innerText = 'Your message has been received successfully.';

    contactForm.reset();
  });
}