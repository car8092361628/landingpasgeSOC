/* ==========================================================================
   landing.js — Landing de SOC gestionado (Wind Telecom, borrador)
   Sin dependencias. Menú móvil, resaltado de la sección actual, aparición al
   desplazar y formulario de borrador (no envía datos).
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    /* ---- Menú móvil ---- */
    var nav = document.getElementById('primary-nav');
    var toggle = document.getElementById('nav-toggle');
    function closeNav() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    }
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); toggle.focus(); }
    });

    /* ---- Sección actual en el menú ---- */
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    function spy() {
      var current = null;
      sections.forEach(function (s) { if (s.getBoundingClientRect().top <= 140) current = s.id; });
      links.forEach(function (a) {
        if (current && byId[current] === a) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { spy(); ticking = false; });
    }, { passive: true });
    spy();

    /* ---- Aparición al desplazar ---- */
    var items = [].slice.call(document.querySelectorAll('.reveal'));
    function settle(el) {
      // Al terminar la animación se quita .reveal para que el hover use su propia transición.
      el.addEventListener('transitionend', function done(e) {
        if (e.target !== el) return;
        el.removeEventListener('transitionend', done);
        el.classList.remove('reveal', 'is-in');
        el.style.transitionDelay = '';
      });
    }
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          settle(en.target);
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      items.forEach(function (el, i) {
        el.style.transitionDelay = (i % 3) * 70 + 'ms';
        io.observe(el);
      });
    }

    /* ---- Formulario de borrador: no envía ni guarda nada ---- */
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      status.hidden = false;
      status.textContent = 'Este formulario es un borrador: no envía ni guarda datos. Conéctalo al CRM, al correo o al formulario corporativo de Wind Telecom antes de publicar.';
      status.focus();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
