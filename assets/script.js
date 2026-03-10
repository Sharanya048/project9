document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for hero button
  document.querySelector('.explore-btn')?.addEventListener('click', () => {
    document.querySelector('footer').scrollIntoView({ behavior: 'smooth' });
  });

  // Counter animation
  function animateCounter(id, start, end, suffix = "") {
    const element = document.getElementById(id);
    if (!element) return;

    let count = start;
    const duration = 2000;
    const step = Math.ceil((end - start) / (duration / 50));

    const counter = setInterval(() => {
      count += step;

      if (count >= end) {
        count = end;
        clearInterval(counter);
      }

      element.textContent = count + suffix;
    }, 50);
  }

  // Run counters
  animateCounter("students", 100, 1500, "+");
  animateCounter("results", 10, 95, "%");
  animateCounter("years", 0, 35, "+");

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(
    '.about-section h2, .about-section p, .about-box, ' +
    '.mission-vision h2, .mission-vision p, .mv-box, .mv-box ul li, ' +
    '.highlights, .stats, .testimonials, .cta, ' +
    'section h2, section h3, section p, section ol, section ul, .card, section iframe, ' +
    '.explore-hero h1, .explore-hero p, ' +
    '.timeline h2, .timeline-item, ' +
    '.achievements h2, .card, ' +
    '.gallery h2, .gallery-item, ' +
    '.facilities h2, .facility, ' +
    '.testimonials h2, .testimonial, ' +
    '.cta h2, .cta p, .cta-btn'
  ).forEach(el => observer.observe(el));

  // Zoom toggle for about boxes
  document.querySelectorAll('.about-box').forEach(box => {
    box.addEventListener('click', () => {
      box.classList.toggle('zoomed');
    });
  });

  // Zoom + highlight toggle for cards
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
      card.classList.toggle('active');
    });
  });
});

// Navigation splash (instant navigation, no artificial delay)
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function() {
    const splash = document.getElementById('logo-splash');
    splash.classList.add('show');
    // allow browser to navigate immediately
  });
});

// Splash fade on page load
window.addEventListener('load', () => {
  const splash = document.getElementById('logo-splash');
  setTimeout(() => {
    splash.classList.add('hide');
  }, 1000); // matches circle animation duration
});
