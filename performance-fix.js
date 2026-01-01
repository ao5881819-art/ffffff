/* ===== Critical Performance Fixes ===== */

/* Disable console.log on production */
(function() {
  const originalLog = console.log;
  const originalWarn = console.warn;
  const originalError = console.error;
  const originalDebug = console.debug;
  
  // Disable console methods on mobile
  if (window.innerWidth <= 768) {
    console.log = function() {};
    console.warn = function() {};
    console.error = function() {};
    console.debug = function() {};
  } else {
    // Limit console calls on desktop
    let logCount = 0;
    console.log = function(...args) {
      if (logCount < 10) {
        originalLog.apply(console, args);
        logCount++;
      }
    };
  }
})();

/* Optimize localStorage usage */
const optimizedStorage = {
  setItem: function(key, value) {
    try {
      // Only store essential data
      if (key.includes('stats') || key.includes('user')) {
        localStorage.setItem(key, value);
      }
    } catch (e) {
      // Silently fail on storage errors
    }
  },
  
  getItem: function(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  },
  
  clear: function() {
    try {
      // Only clear non-essential data
      const keysToKeep = ['user', 'auth', 'stats'];
      const allKeys = Object.keys(localStorage);
      
      allKeys.forEach(key => {
        if (!keysToKeep.some(keepKey => key.includes(keepKey))) {
          localStorage.removeItem(key);
        }
      });
    } catch (e) {
      // Silently fail
    }
  }
};

/* Replace localStorage calls on mobile */
if (window.innerWidth <= 768) {
  window.localStorage = optimizedStorage;
}

/* Memory cleanup */
function performCleanup() {
  // Clear unused timers
  const highestTimeoutId = setTimeout(() => {}, 0);
  for (let i = 0; i < highestTimeoutId; i++) {
    clearTimeout(i);
  }
}

/* Optimize images loading */
function optimizeImages() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    // Add loading="lazy" attribute
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }
    
    // Optimize size
    if (img.naturalWidth > 800) {
      img.style.maxWidth = '100%';
      img.style.height = 'auto';
    }
  });
}

/* Initialize optimizations */
document.addEventListener('DOMContentLoaded', function() {
  // Check if mobile
  const isMobile = window.innerWidth <= 768;
  
  if (isMobile) {
    // Perform mobile optimizations
    optimizeImages();
    
    // Cleanup every 30 seconds
    setInterval(performCleanup, 30000);
    
    // Clear storage on page load
    optimizedStorage.clear();
  }
});

/* Network optimization */
if (navigator.connection) {
  const connection = navigator.connection;
  
  // Adjust based on connection quality
  if (connection.saveData || connection.effectiveType.includes('2g')) {
    // Enable ultra-low mode
    document.documentElement.classList.add('ultra-low-mode');
  }
}
