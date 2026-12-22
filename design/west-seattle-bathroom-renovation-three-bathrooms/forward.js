'use strict';
// The three West Seattle bathrooms each have their own page now.
// A saved link to one room's view opens that room's page, with the view kept.
(() => {
  const rest = location.search + location.hash;
  const room = /[?&]view=(guest-|room-2)|#room-2/.test(rest) ? 'guest'
    : /[?&]view=(master-|room-3)|#room-3/.test(rest) ? 'primary' : 'basement';
  location.replace('../west-seattle-' + room + '-bathroom-renovation/' + rest);
})();
