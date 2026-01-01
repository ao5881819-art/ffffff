/* ===== Mobile Performance JavaScript Optimizations ===== */

// Disable heavy animations on mobile
function isMobile() {
  return window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Disable animations on mobile
if (isMobile()) {
  // Disable all animations
  const style = document.createElement('style');
  style.innerHTML = `
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
      transform: none !important;
    }
  `;
  document.head.appendChild(style);
  
  // Remove heavy elements
  document.addEventListener('DOMContentLoaded', function() {
    // Remove animated backgrounds
    const animatedElements = document.querySelectorAll('.animated-bg, .social-icons-bg, #snow-bg, .particle');
    animatedElements.forEach(el => el.remove());
    
    // Optimize images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      img.loading = 'lazy';
      if (img.naturalWidth > 800) {
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
      }
    });
    
    // Reduce timers
    if (window.performanceTimer) {
      clearInterval(window.performanceTimer);
    }
  });
}

// Optimize scrolling performance
let scrollTimeout;
window.addEventListener('scroll', function() {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }
  
  scrollTimeout = window.requestAnimationFrame(function() {
    // Handle scroll
  });
});

// Reduce JavaScript intervals on mobile
if (isMobile()) {
  // Reduce update frequency
  const originalSetInterval = window.setInterval;
  window.setInterval = function(callback, delay) {
    return originalSetInterval.call(this, callback, Math.max(delay, 1000));
  };
  
  // Reduce timeout frequency
  const originalSetTimeout = window.setTimeout;
  window.setTimeout = function(callback, delay) {
    return originalSetTimeout.call(this, callback, Math.max(delay, 500));
  };
}

// Memory management
function cleanupMemory() {
  // Clear unused timers
  const timers = window.performanceTimers || [];
  timers.forEach(timer => clearInterval(timer));
  window.performanceTimers = [];
  
  // Remove event listeners
  const elements = document.querySelectorAll('[data-event-listener]');
  elements.forEach(el => {
    el.removeEventListener('click', el._clickHandler);
    el.removeAttribute('data-event-listener');
  });
}

// Run cleanup periodically
if (isMobile()) {
  setInterval(cleanupMemory, 30000); // Every 30 seconds
}

// Optimize form inputs on mobile
document.addEventListener('DOMContentLoaded', function() {
  if (isMobile()) {
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.setAttribute('autocomplete', 'off');
      input.setAttribute('autocorrect', 'off');
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('spellcheck', 'false');
    });
  }
});

// Disable heavy CSS effects on mobile
function disableHeavyEffects() {
  if (isMobile()) {
    // Disable backdrop-filter
    const elements = document.querySelectorAll('*');
    elements.forEach(el => {
      const style = window.getComputedStyle(el);
      if (style.backdropFilter !== 'none') {
        el.style.backdropFilter = 'none';
      }
      if (style.filter !== 'none') {
        el.style.filter = 'none';
      }
    });
  }
}

// Run optimizations
document.addEventListener('DOMContentLoaded', disableHeavyEffects);
window.addEventListener('resize', disableHeavyEffects);
