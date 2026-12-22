(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  var smallScreen = window.matchMedia('(max-width: 768px)').matches;
  var lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  var lightMode = coarsePointer || smallScreen || lowPower;
  var lenis = null;
  var rafId = null;

  function headerOffset() {
    var header = document.querySelector('header');
    return header ? -(header.getBoundingClientRect().height + 12) : -84;
  }

  function focusTarget(target) {
    if (!target || target === document.body) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
  }

  function goTo(hash, push) {
    var target = hash && hash !== '#' ? document.querySelector(hash) : null;
    if (hash && hash !== '#' && !target) return false;

    if (push) {
      try { history.pushState(null, '', hash || '#'); } catch (e) {}
    }

    if (lenis) {
      lenis.scrollTo(target || 0, {
        offset: target ? headerOffset() : 0,
        duration: 1.15,
        easing: function (t) { return 1 - Math.pow(1 - t, 4); },
        onComplete: function () { focusTarget(target); }
      });
    } else {
      var top = target
        ? target.getBoundingClientRect().top + window.scrollY + headerOffset()
        : 0;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
      window.setTimeout(function () { focusTarget(target); }, reduceMotion ? 0 : 650);
    }
    return true;
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var hash = link.getAttribute('href');
    if (!hash || (hash !== '#' && !document.querySelector(hash))) return;
    event.preventDefault();
    goTo(hash, true);
  });

  if (reduceMotion || saveData) return;

  var style = document.createElement('style');
  style.textContent = 'html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto!important}.lenis.lenis-smooth [data-lenis-prevent]{overscroll-behavior:contain}.lenis.lenis-stopped{overflow:hidden}';
  document.head.appendChild(style);

  function load(src) {
    return new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(true); };
      script.onerror = function () { resolve(false); };
      document.head.appendChild(script);
    });
  }

  function splitWords(el) {
    var words = [];
    function walk(node) {
      Array.from(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var fragment = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              fragment.appendChild(document.createTextNode(' '));
              return;
            }
            var span = document.createElement('span');
            span.className = 'gsap-word';
            span.textContent = part;
            words.push(span);
            fragment.appendChild(span);
          });
          node.replaceChild(fragment, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    }
    walk(el);
    return words;
  }

  function initHeadings() {
    if (!window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });
    document.querySelectorAll('main h2').forEach(function (heading) {
      var words = splitWords(heading);
      if (!words.length) return;
      window.gsap.fromTo(words,
        { y: lightMode ? 14 : 24, opacity: 0, rotate: lightMode ? 0 : 1.5 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: lightMode ? 0.45 : 0.7,
          stagger: lightMode ? 0.025 : 0.06,
          overwrite: 'auto',
          onStart: function () { words.forEach(function (w) { w.style.willChange = 'transform, opacity'; }); },
          ease: 'power3.out',
          scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
          onComplete: function () {
            window.gsap.set(words, { clearProps: 'transform,opacity,willChange' });
          }
        });
    });
  }

  function startLoad() {
  Promise.all([
    lightMode ? Promise.resolve(false) : load('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js'),
    load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js').then(function () {
      return load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js');
    })
  ]).then(function () {
    if (window.Lenis) {
      try {
        lenis = new window.Lenis({
          lerp: 0.11,
          smoothWheel: true,
          syncTouch: false,
          anchors: false,
          prevent: function (node) {
            return !!(node.closest && node.closest(
              '.mid-bot-panel, [data-lenis-prevent], textarea, select'
            ));
          }
        });
        window.__marsekalLenis = lenis;
      } catch (e) {
        lenis = null;
      }
    }

    initHeadings();

    if (lenis && window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(500, 33);
      window.ScrollTrigger.refresh();
    } else if (lenis) {
      var raf = function (time) {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    if (window.ScrollTrigger) {
      window.addEventListener('load', function () {
        window.ScrollTrigger.refresh();
      }, { once: true });
    }
  });
  }
  var started = false;
  function kick() { if (started) return; started = true; startLoad(); }
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (e) {
    window.addEventListener(e, kick, { once: true, passive: true });
  });
  if ('requestIdleCallback' in window) requestIdleCallback(kick, { timeout: 3500 });
  else setTimeout(kick, 2500);
})();
