// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

darkModeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  // Save preference
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// On load, set theme from localStorage
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
  }
});

// Search Form Validation
const searchForm = document.getElementById('searchForm');
const searchError = document.getElementById('searchError');

searchForm.addEventListener('submit', function(e) {
  e.preventDefault();
  searchError.textContent = '';
  const dest = document.getElementById('destination').value.trim();
  const date = document.getElementById('date').value;
  const budget = document.getElementById('budget').value.trim();

  let error = '';
  if (!dest) error = 'Please enter a destination.';
  else if (!date) error = 'Please select a date.';
  else if (!budget || isNaN(budget) || Number(budget) < 1) error = 'Please enter a valid budget.';

  if (error) {
    searchError.textContent = error;
    return;
  }
  // Simulate search (no backend)
  alert(`Searching for trips to "${dest}" on ${date} with a budget of $${budget}.`);
  searchForm.reset();
});

// Scroll-To-Top Button
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});