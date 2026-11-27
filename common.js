(function () {
  'use strict';

  var menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.removeAttribute('open');
      });
    });
  }

  var heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    heroSearch.addEventListener('submit', function (event) {
      event.preventDefault();
      var params = new URLSearchParams();
      var keyword = heroSearch.querySelector('[name="search"]').value.trim();
      var city = heroSearch.querySelector('[name="city"]').value.trim();
      if (keyword) params.set('search', keyword);
      if (city) params.set('city', city);
      var query = params.toString();
      window.location.href = 'errands.html' + (query ? '?' + query : '');
    });
  }
})();
