(function () {
  'use strict';

  /* ======================================================================
     GOOGLE SIGN-IN CONFIGURATION
     ----------------------------------------------------------------------
     1. Go to https://console.cloud.google.com/apis/credentials
     2. Create credentials -> OAuth client ID -> Application type: Web application
     3. Under "Authorized JavaScript origins", add:
          https://link1.org
          https://www.link1.org
        (For local testing also add your localhost origin.)
     4. Paste the generated Client ID below, then save and push to GitHub.
     The same Client ID is used on all three pages.
     ====================================================================== */
  var GOOGLE_CLIENT_ID = '599376616786-ap93078l4drf2kp6sfou7i9gh7fjv8pi.apps.googleusercontent.com';

  var SESSION_KEY = 'link1_user';
  var AUTH_EVENT = 'link1:auth';
  var gisReady = false;
  var gisFailed = false;
  var currentUser = null;

  function isConfigured() {
    return typeof GOOGLE_CLIENT_ID === 'string' &&
      GOOGLE_CLIENT_ID.length > 0 &&
      GOOGLE_CLIENT_ID.indexOf('YOUR_') !== 0;
  }

  function getSlots() {
    return Array.prototype.slice.call(document.querySelectorAll('[data-auth-slot]'));
  }

  function decodeCredential(credential) {
    try {
      var part = String(credential).split('.')[1];
      var base64 = part.replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) base64 += '=';
      var binary = atob(base64);
      var bytes = new Uint8Array(binary.length);
      for (var i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
      var json = new TextDecoder('utf-8').decode(bytes);
      return JSON.parse(json);
    } catch (error) {
      return null;
    }
  }

  function normalizeUser(payload) {
    if (!payload || !payload.sub) return null;
    var name = payload.name || payload.given_name || payload.email || 'Member';
    return {
      id: payload.sub,
      name: name,
      firstName: payload.given_name || name.split(' ')[0],
      email: payload.email || '',
      picture: payload.picture || ''
    };
  }

  function loadSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && parsed.id ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function saveSession(user) {
    try {
      if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      else localStorage.removeItem(SESSION_KEY);
    } catch (error) {
      /* Storage may be unavailable in private mode; sign-in still works for this tab. */
    }
  }

  function makeAvatar(user) {
    if (user.picture) {
      var img = document.createElement('img');
      img.className = 'user-avatar';
      img.src = user.picture;
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', function () {
        img.style.display = 'none';
        var fallback = img.parentNode.querySelector('.user-avatar-fallback');
        if (fallback) fallback.style.display = 'grid';
      });
      return img;
    }
    return null;
  }

  function buildUserMenu(user) {
    var details = document.createElement('details');
    details.className = 'user-menu';

    var summary = document.createElement('summary');
    summary.className = 'user-menu-summary';
    summary.setAttribute('aria-label', 'Account menu for ' + user.name);

    var avatarWrap = document.createElement('span');
    avatarWrap.className = 'user-avatar-wrap';
    var fallback = document.createElement('span');
    fallback.className = 'user-avatar-fallback';
    fallback.textContent = (user.firstName || user.name || '?').charAt(0).toUpperCase();
    avatarWrap.appendChild(fallback);
    var img = makeAvatar(user);
    if (img) {
      avatarWrap.appendChild(img);
      fallback.style.display = 'none';
    }
    summary.appendChild(avatarWrap);

    var label = document.createElement('span');
    label.className = 'user-name';
    label.textContent = user.firstName || user.name;
    summary.appendChild(label);
    details.appendChild(summary);

    var dropdown = document.createElement('div');
    dropdown.className = 'user-dropdown';

    var greeting = document.createElement('div');
    greeting.className = 'user-dropdown-greeting';
    greeting.textContent = 'Signed in as';
    dropdown.appendChild(greeting);

    var fullName = document.createElement('div');
    fullName.className = 'user-dropdown-name';
    fullName.textContent = user.name;
    dropdown.appendChild(fullName);

    if (user.email) {
      var email = document.createElement('div');
      email.className = 'user-dropdown-email';
      email.textContent = user.email;
      dropdown.appendChild(email);
    }

    var signOut = document.createElement('button');
    signOut.type = 'button';
    signOut.className = 'sign-out-btn';
    signOut.textContent = 'Sign out';
    signOut.addEventListener('click', function (event) {
      event.preventDefault();
      signOutCurrentUser();
    });
    dropdown.appendChild(signOut);

    details.appendChild(dropdown);
    return details;
  }

  function renderSignedIn(user) {
    getSlots().forEach(function (slot) {
      slot.textContent = '';
      slot.appendChild(buildUserMenu(user));
    });
  }

  function renderFallback(slot) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-outline btn-sm signin-fallback';
    button.innerHTML = '<svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">' +
      '<path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.7 9.5 24 9.5z"/>' +
      '<path fill="#4285F4" d="M46.1 24.6c0-1.6-.2-3.2-.5-4.7H24v9.3h12.4c-.5 2.9-2.1 5.4-4.6 7.1l7.4 5.7c4.3-4 6.9-9.9 6.9-17.4z"/>' +
      '<path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C.9 16.2 0 19.9 0 24s.9 7.8 2.6 11.2l7.8-6.5z"/>' +
      '<path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.4-5.7c-2 1.4-4.7 2.2-7.8 2.2-6.3 0-11.7-3.7-13.6-9.3l-7.8 6.5C6.5 42.6 14.6 48 24 48z"/>' +
      '</svg><span>Sign in with Google</span>';
    button.addEventListener('click', function () {
      showNotice('Google sign-in is not configured yet. Add your Google Client ID in auth.js to enable it.');
    });
    slot.textContent = '';
    slot.appendChild(button);
  }

  function renderSignedOut() {
    getSlots().forEach(function (slot) {
      if (gisReady && !gisFailed && isConfigured() && window.google && window.google.accounts) {
        slot.textContent = '';
        window.google.accounts.id.renderButton(slot, {
          theme: 'outline',
          size: 'small',
          shape: 'pill',
          text: 'signin_with',
          logo_alignment: 'left',
          width: 190
        });
      } else {
        renderFallback(slot);
      }
    });
  }

  function showNotice(message) {
    var notice = document.getElementById('authNotice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'authNotice';
      notice.className = 'auth-notice';
      notice.setAttribute('role', 'status');
      document.body.appendChild(notice);
    }
    notice.textContent = message;
    notice.classList.add('is-visible');
    window.clearTimeout(notice._timer);
    notice._timer = window.setTimeout(function () {
      notice.classList.remove('is-visible');
    }, 6000);
  }

  function applyUser(user) {
    currentUser = user || null;
    saveSession(currentUser);
    if (currentUser) renderSignedIn(currentUser);
    else renderSignedOut();
    document.dispatchEvent(new CustomEvent(AUTH_EVENT, { detail: { user: currentUser } }));
  }

  function handleCredentialResponse(response) {
    var user = normalizeUser(decodeCredential(response && response.credential));
    if (!user) {
      showNotice('Google sign-in could not read your profile. Please try again.');
      return;
    }
    applyUser(user);
  }

  function signOutCurrentUser() {
    if (gisReady && window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.disableAutoSelect();
    }
    applyUser(null);
  }

  function loadGis(callback) {
    if (!isConfigured()) {
      callback();
      return;
    }
    if (window.google && window.google.accounts) {
      callback();
      return;
    }
    var existing = document.querySelector('script[data-gis]');
    if (existing) {
      existing.addEventListener('load', callback);
      existing.addEventListener('error', function () {
        gisFailed = true;
        callback();
      });
      return;
    }
    var script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.setAttribute('data-gis', '');
    script.addEventListener('load', callback);
    script.addEventListener('error', function () {
      gisFailed = true;
      callback();
    });
    document.head.appendChild(script);
  }

  function renderAuthState() {
    if (currentUser) renderSignedIn(currentUser);
    else renderSignedOut();
  }

  function initGis() {
    if (!isConfigured() || gisFailed || !window.google || !window.google.accounts) {
      renderAuthState();
      return;
    }
    try {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse,
        ux_mode: 'popup'
      });
      gisReady = true;
    } catch (error) {
      gisFailed = true;
    }
    renderAuthState();
  }

  function init() {
    currentUser = loadSession();
    renderAuthState();
    loadGis(initGis);
    window.addEventListener('storage', function (event) {
      if (event.key !== SESSION_KEY) return;
      currentUser = loadSession();
      renderAuthState();
    });
  }

  window.Link1Auth = {
    getUser: function () { return currentUser; },
    signOut: signOutCurrentUser,
    isConfigured: isConfigured
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
