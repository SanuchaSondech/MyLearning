/**
 * Interactive Machine Learning Hub - Core Application Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  
  // Initialize each module safely with try-catch so one tab never breaks another
  const tabs = [
    { name: 'Tab 1 (Intro & LMS)', fn: window.initTab1 },
    { name: 'Tab 2 (Concept Learning)', fn: window.initTab2 },
    { name: 'Tab 3 (Decision Tree)', fn: window.initTab3 },
    { name: 'Tab 4 (k-NN)', fn: window.initTab4 },
    { name: 'Tab 5 (Neural Networks)', fn: window.initTab5 },
    { name: 'Tab 6 (Clustering)', fn: window.initTab6 }
  ];

  tabs.forEach(t => {
    if (typeof t.fn === 'function') {
      try {
        t.fn();
      } catch (err) {
        console.error(`Error initializing ${t.name}:`, err);
      }
    }
  });
});

function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      // Update active states
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }

      // Trigger resize for any active canvases
      window.dispatchEvent(new Event('resize'));
    });
  });
}

// Utility formatting functions
window.formatNum = (num, decimals = 3) => {
  if (isNaN(num)) return '0.000';
  return Number(num).toFixed(decimals);
};
