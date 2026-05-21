/* =====================================================================
   La Locanda del Monte — script.js v2
   Gestisce: nav, hero, reveal, parallax, form prenotazione
   ===================================================================== */
(function () {
  'use strict';

  /* ----------------------------------------------------------------
     FORMSPREE: sostituisci con il tuo ID dopo aver creato il form
     su formspree.io → New Project → Form
     ---------------------------------------------------------------- */
  var FORMSPREE_ID = 'YOUR_FORM_ID';

  /* ---------- Hero entrance ---------- */
  var hero = document.querySelector('.hero');
  if (hero) requestAnimationFrame(function () { hero.classList.add('loaded'); });

  /* ---------- Nav: scrolled state ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Nav: mobile burger ---------- */
  var burger  = document.getElementById('navBurger');
  var navLinks = document.getElementById('navLinks');
  function closeMenu() {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = burger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- Hero parallax ---------- */
  var layers  = document.querySelectorAll('.scene-layer');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouseX  = 0, ticking = false;
  function doParallax() {
    var y = window.scrollY;
    layers.forEach(function (l) {
      var d = parseFloat(l.getAttribute('data-depth')) || 0;
      l.style.transform = 'translate3d(' + (mouseX * d * 0.45) + 'px,' + (-(y * d) / 100) + 'px,0)';
    });
    ticking = false;
  }
  if (!reduced && layers.length) {
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(doParallax); ticking = true; }
    }, { passive: true });
    window.addEventListener('pointermove', function (e) {
      mouseX = e.clientX / window.innerWidth - 0.5;
      if (!ticking) { requestAnimationFrame(doParallax); ticking = true; }
    }, { passive: true });
  }

  /* ---------- Anno footer ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Data minima nel campo data (oggi) ---------- */
  var dateInput = document.getElementById('f-data');
  if (dateInput) {
    var today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  /* ---------- Form prenotazione ---------- */
  var form       = document.getElementById('bookingForm');
  var submitBtn  = document.getElementById('formSubmit');
  var errorsBox  = document.getElementById('formErrors');
  var successBox = document.getElementById('formSuccess');

  if (!form) return;

  function validate() {
    var errors = [];
    var required = form.querySelectorAll('[required]');
    required.forEach(function (field) {
      field.classList.remove('error');
      var val = field.value.trim();
      if (!val) {
        field.classList.add('error');
        var label = form.querySelector('label[for="' + field.id + '"]');
        var name  = label ? label.textContent.replace('*', '').trim() : 'Campo';
        errors.push(name + ' è obbligatorio.');
      }
    });
    // email format
    var emailField = document.getElementById('f-email');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.classList.add('error');
      errors.push("Inserisci un'email valida.");
    }
    return errors;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorsBox.classList.remove('show');
    successBox.classList.remove('show');

    var errors = validate();
    if (errors.length) {
      errorsBox.innerHTML = errors.map(function (m) { return '<p>• ' + m + '</p>'; }).join('');
      errorsBox.classList.add('show');
      errorsBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    /* Demo mode se FORMSPREE_ID non è stato configurato */
    if (FORMSPREE_ID === 'YOUR_FORM_ID') {
      simulateSuccess();
      return;
    }

    /* Invio reale a Formspree */
    submitBtn.classList.add('loading');
    var data = new FormData(form);
    fetch('https://formspree.io/f/' + FORMSPREE_ID, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
    .then(function (res) {
      submitBtn.classList.remove('loading');
      if (res.ok) {
        showSuccess();
      } else {
        return res.json().then(function (json) {
          var msg = (json && json.errors) ? json.errors.map(function (x) { return x.message; }).join(', ') : 'Errore di invio. Riprova o contattaci per telefono.';
          errorsBox.innerHTML = '<p>' + msg + '</p>';
          errorsBox.classList.add('show');
        });
      }
    })
    .catch(function () {
      submitBtn.classList.remove('loading');
      errorsBox.innerHTML = '<p>Connessione non riuscita. Contattaci direttamente per telefono.</p>';
      errorsBox.classList.add('show');
    });
  });

  function showSuccess() {
    form.querySelectorAll('input,select,textarea,button').forEach(function (el) { el.disabled = true; });
    successBox.classList.add('show');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* Simula successo in modalità demo (FORMSPREE_ID non configurato) */
  function simulateSuccess() {
    submitBtn.classList.add('loading');
    setTimeout(function () {
      submitBtn.classList.remove('loading');
      showSuccess();
    }, 1200);
  }

  /* Rimuove classe error al click/change */
  form.querySelectorAll('input,select,textarea').forEach(function (f) {
    f.addEventListener('input', function () { f.classList.remove('error'); });
    f.addEventListener('change', function () { f.classList.remove('error'); });
  });

})();
