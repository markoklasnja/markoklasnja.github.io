document.addEventListener('DOMContentLoaded', function () {
  var menu = document.querySelector('.site-menu');
  if (!menu) return;
  var button = menu.querySelector('summary');

  document.addEventListener('click', function (event) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      button.focus();
    }
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { menu.open = false; });
  });
});
