const toggle = document.getElementById('status-toggle');
const banner = document.getElementById('status-banner');

if (toggle && banner) {
  toggle.addEventListener('click', () => {
    banner.classList.toggle('is-open');
    toggle.textContent = banner.classList.contains('is-open')
      ? 'Execution status visible for Prepare the UI shell and reusable components for onboarding'
      : 'Show execution status';
  });
}
