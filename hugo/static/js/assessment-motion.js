/* ============================================================
   CoreScale - /assessment-aws/ motion layer
   Runs on top of site-motion.js (data-split-hero, data-reveal,
   data-batch-grid). Adds: hero intro timeline, flow diagram,
   pointer glow, 3D card tilt, card spotlights, magnetic CTA,
   scroll progress, scrubbed step line, word reveals, FAQ open.
   Rules:
   - Content stays fully visible without JS (initial states set here).
   - prefers-reduced-motion: no transforms, splits or scrubs.
   - Pointer effects only on fine pointers (hover: hover).
   ============================================================ */
(function () {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) { return; }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  var plugins = [ScrollTrigger];
  if (window.SplitText) { plugins.push(window.SplitText); }
  if (window.MotionPathPlugin) { plugins.push(window.MotionPathPlugin); }
  gsap.registerPlugin.apply(gsap, plugins);

  var mm = gsap.matchMedia();

  mm.add({
    motion: '(prefers-reduced-motion: no-preference)',
    fine: '(hover: hover) and (pointer: fine)',
    desktop: '(min-width: 901px)'
  }, function (ctx) {
    var c = ctx.conditions;
    if (!c.motion) { return; }

    /* 1. Hero intro: supporting copy, CTAs, card */
    try {
      var intro = gsap.utils.toArray('[data-asm-intro]');
      var card = document.querySelector('[data-asm-card]');
      var outcomes = gsap.utils.toArray('[data-asm-outcomes] > li');
      var tl = gsap.timeline({ delay: 0.15 });
      if (intro.length) {
        tl.from(intro, {
          autoAlpha: 0, y: 18, duration: 0.6, ease: 'power3.out', stagger: 0.1,
          clearProps: 'transform,opacity,visibility'
        }, 0.1);
      }
      if (card) {
        tl.from(card, {
          autoAlpha: 0, y: 46, rotateX: 10, scale: 0.97, duration: 0.95, ease: 'power3.out',
          clearProps: 'opacity,visibility'
        }, 0.2);
      }
      if (outcomes.length) {
        tl.from(outcomes, {
          autoAlpha: 0, x: -14, duration: 0.45, ease: 'power2.out', stagger: 0.1,
          clearProps: 'transform,opacity,visibility'
        }, 0.75);
      }
    } catch (e) {}

    /* 2. Flow diagram: draw paths, then pulses travel to AWS */
    try {
      var flow = document.querySelector('[data-asm-flow]');
      if (flow) {
        var paths = flow.querySelectorAll('[data-asm-path]');
        gsap.from(paths, { autoAlpha: 0, duration: 0.8, ease: 'power2.out', stagger: 0.12, delay: 0.7, clearProps: 'opacity,visibility' });
        if (window.MotionPathPlugin) {
          var ns = 'http://www.w3.org/2000/svg';
          Array.prototype.forEach.call(paths, function (p, i) {
            var dot = document.createElementNS(ns, 'circle');
            dot.setAttribute('r', '3.2');
            dot.setAttribute('fill', '#FFB547');
            dot.setAttribute('style', 'filter:drop-shadow(0 0 4px rgba(255,153,0,.9))');
            flow.appendChild(dot);
            gsap.set(dot, { autoAlpha: 0 });
            gsap.timeline({ repeat: -1, delay: 1.6 + i * 0.55, repeatDelay: 0.9 })
              .to(dot, { autoAlpha: 1, duration: 0.15 })
              .to(dot, {
                duration: 1.5, ease: 'power1.inOut',
                motionPath: { path: p, align: p, alignOrigin: [0.5, 0.5] }
              }, 0)
              .to(dot, { autoAlpha: 0, duration: 0.2 }, '-=0.2');
          });
        }
      }
    } catch (e) {}

    /* 3. Scroll progress bar */
    try {
      var bar = document.querySelector('[data-asm-progress]');
      if (bar) {
        gsap.to(bar, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
        });
      }
    } catch (e) {}

    /* 4. Section titles: word-by-word masked reveal */
    try {
      if (window.SplitText) {
        gsap.utils.toArray('[data-asm-words]').forEach(function (h) {
          window.SplitText.create(h, {
            type: 'words', mask: 'words', autoSplit: true,
            onSplit: function (self) {
              return gsap.from(self.words, {
                yPercent: 110, duration: 0.7, ease: 'power3.out', stagger: 0.06,
                scrollTrigger: { trigger: h, start: 'top 88%', once: true }
              });
            }
          });
        });
      }
    } catch (e) {}

    /* 5. "Como funciona": line scrubs with scroll, steps light up */
    try {
      var steps = document.querySelector('[data-asm-steps]');
      if (steps) {
        var line = steps.querySelector('[data-asm-steps-line]');
        var items = gsap.utils.toArray(steps.querySelectorAll('[data-asm-step]'));
        if (c.desktop && line) {
          gsap.set(items, { autoAlpha: 0.25 });
          var lit = items.map(function () { return false; });
          gsap.fromTo(line, { scaleX: 0 }, {
            scaleX: 1, ease: 'none',
            scrollTrigger: {
              trigger: steps, start: 'top 82%', end: 'bottom 55%', scrub: 0.6,
              onUpdate: function (self) {
                items.forEach(function (li, i) {
                  var on = self.progress >= (i / items.length) + 0.02 || self.progress > 0.98;
                  if (on !== lit[i]) {
                    lit[i] = on;
                    gsap.to(li, { autoAlpha: on ? 1 : 0.25, duration: 0.45, ease: 'power2.out', overwrite: true });
                  }
                });
              }
            }
          });
        } else {
          gsap.from(items, {
            autoAlpha: 0, y: 20, duration: 0.5, ease: 'power2.out', stagger: 0.1,
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: steps, start: 'top 88%', once: true }
          });
        }
      }
    } catch (e) {}

    /* 6. FAQ: animate answer on open */
    try {
      gsap.utils.toArray('.asm-faq').forEach(function (d) {
        d.addEventListener('toggle', function () {
          if (!d.open) { return; }
          var p = d.querySelector('p');
          if (p) { gsap.fromTo(p, { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }); }
        });
      });
    } catch (e) {}

    if (!c.fine) { return; }

    /* 7. Hero pointer glow */
    var cleanups = [];
    try {
      var hero = document.querySelector('[data-asm-hero]');
      if (hero) {
        var onHero = function (ev) {
          var r = hero.getBoundingClientRect();
          hero.style.setProperty('--gx', (ev.clientX - r.left) + 'px');
          hero.style.setProperty('--gy', (ev.clientY - r.top) + 'px');
        };
        hero.addEventListener('pointermove', onHero);
        cleanups.push(function () { hero.removeEventListener('pointermove', onHero); });
      }
    } catch (e) {}

    /* 8. 3D tilt on hero card */
    try {
      var tiltCard = document.querySelector('[data-asm-card]');
      if (tiltCard && c.desktop) {
        var rx = gsap.quickTo(tiltCard, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        var ry = gsap.quickTo(tiltCard, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        var onTilt = function (ev) {
          var r = tiltCard.getBoundingClientRect();
          var px = (ev.clientX - r.left) / r.width - 0.5;
          var py = (ev.clientY - r.top) / r.height - 0.5;
          ry(px * 9); rx(-py * 9);
        };
        var offTilt = function () { rx(0); ry(0); };
        tiltCard.addEventListener('pointermove', onTilt);
        tiltCard.addEventListener('pointerleave', offTilt);
        cleanups.push(function () {
          tiltCard.removeEventListener('pointermove', onTilt);
          tiltCard.removeEventListener('pointerleave', offTilt);
        });
      }
    } catch (e) {}

    /* 9. Spotlight border that follows the pointer */
    try {
      gsap.utils.toArray('[data-asm-spot]').forEach(function (el) {
        var onSpot = function (ev) {
          var r = el.getBoundingClientRect();
          el.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
          el.style.setProperty('--my', (ev.clientY - r.top) + 'px');
        };
        el.addEventListener('pointermove', onSpot);
        cleanups.push(function () { el.removeEventListener('pointermove', onSpot); });
      });
    } catch (e) {}

    /* 10. Magnetic primary CTA */
    try {
      gsap.utils.toArray('[data-asm-magnetic]').forEach(function (btn) {
        var mx = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
        var my = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
        var onMag = function (ev) {
          var r = btn.getBoundingClientRect();
          mx((ev.clientX - (r.left + r.width / 2)) * 0.25);
          my((ev.clientY - (r.top + r.height / 2)) * 0.35);
        };
        var offMag = function () { mx(0); my(0); };
        btn.addEventListener('pointermove', onMag);
        btn.addEventListener('pointerleave', offMag);
        cleanups.push(function () {
          btn.removeEventListener('pointermove', onMag);
          btn.removeEventListener('pointerleave', offMag);
        });
      });
    } catch (e) {}

    return function () { cleanups.forEach(function (fn) { fn(); }); };
  });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
