document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('[data-mobile-toggle]');
  var nav = document.querySelector('[data-nav-links]');
  if (toggle && nav) {
    toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
  }
  var toast = document.getElementById('copy-toast');
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email') || 'service@frost-flows.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email);
      }
      if (toast) {
        toast.textContent = 'Copied official enquiry email: ' + email;
        toast.classList.add('show');
        setTimeout(function () { toast.classList.remove('show'); }, 2600);
      }
    });
  });
});
