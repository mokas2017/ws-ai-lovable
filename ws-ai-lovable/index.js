// This file contains the JavaScript functionality for the webpage.
// It includes an event listener for smooth scrolling to the projects section when the button is clicked.
// It also manages the blur-up effect for the profile photo.

document.addEventListener('DOMContentLoaded', function () {
  const img = document.getElementById('profilePhoto');
  if (img) {
    img.classList.add('is-loading');

    // Si déjà chargé
    if (img.complete && img.naturalWidth !== 0) {
      img.classList.remove('is-loading');
    } else {
      img.addEventListener('load', () => img.classList.remove('is-loading'));
      img.addEventListener('error', () => {
        img.classList.remove('is-loading');
        img.classList.add('failed');
      });
    }
  }

  const cta = document.getElementById('ctaButton');
  const projects = document.getElementById('projects');
  if (cta && projects) {
    cta.addEventListener('click', function () {
      projects.scrollIntoView({ behavior: 'smooth' });
    });
  }
});

// Replace the image placeholder with a real photo
// Uncomment and modify this line to use your own photo
// document.getElementById('profilePhoto').src = 'path/to/your/photo.jpg';