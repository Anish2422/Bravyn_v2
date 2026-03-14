// Form Validation and Submission
const form = document.getElementById('contactForm');
const successMessage = document.getElementById('form-success');
const errorMessage = document.getElementById('form-error');
const submitButton = document.getElementById('submit-button');

function showMessage(element) {
  element.style.opacity = '1';
  setTimeout(() => {
    element.style.opacity = '0';
  }, 4000);
}

function validateForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !emailRegex.test(email)) {
    return false;
  }
  return true;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    errorMessage.textContent = 'Please enter a valid name, email and phone number.';
    showMessage(errorMessage);
    return;
  }

  const formData = new FormData(form);

  submitButton.disabled = true;
  const originalText = submitButton.innerHTML;
  submitButton.innerHTML = 'Sending <span class="spinner"></span>';

  try {
    const response = await fetch('https://formspree.io/f/xpwdqdjo', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      form.reset();
      successMessage.textContent = "Thank you! We'll be in touch soon.";
      showMessage(successMessage);
    } else {
      throw new Error('Form submission failed');
    }
  } catch (error) {
    errorMessage.textContent = 'Oops! Something went wrong. Please try again.';
    showMessage(errorMessage);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalText;
  }
});

window.addEventListener('DOMContentLoaded', () => {

  // Navbar shrink on scroll
  const navbarShrink = () => {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    nav.classList.toggle('navbar-shrink', window.scrollY !== 0);
  };

  navbarShrink();
  document.addEventListener('scroll', navbarShrink, { passive: true });

  // Bootstrap ScrollSpy
  const mainNav = document.getElementById('mainNav');
  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, {
      target: '#mainNav',
      rootMargin: '0px 0px -40%',
    });
  }

  // Collapse navbar on mobile link click
  const navbarToggler = document.querySelector('.navbar-toggler');
  document.querySelectorAll('#navbarResponsive .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.getComputedStyle(navbarToggler).display !== 'none') {
        navbarToggler.click();
      }
    });
  });

  // Scroll reveal via Intersection Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  document.querySelectorAll('.reveal-fade, .reveal-up').forEach((el) => {
    revealObserver.observe(el);
  });

});
