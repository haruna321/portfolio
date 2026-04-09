// Header scroll state
const header = document.getElementById('js-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('l-header--scrolled', window.scrollY > 40);
});

// Scroll reveal
const revealEls = document.querySelectorAll('.u-reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('u-reveal--visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));
