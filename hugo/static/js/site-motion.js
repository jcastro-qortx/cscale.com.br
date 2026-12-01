/* ============================================================
   CoreScale — orquestrador de movimento para páginas internas
   GSAP 3.15 + ScrollTrigger + SplitText + TextPlugin (opcionais).
   Regras:
   - Conteúdo 100% visível sem JS (estados iniciais só aqui).
   - prefers-reduced-motion: zero splits, reveals ou count-ups.
   ============================================================ */
(function () {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) { return; }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  var plugins = [ScrollTrigger];
  if (window.SplitText) { plugins.push(window.SplitText); }
  if (window.TextPlugin) { plugins.push(window.TextPlugin); }
  gsap.registerPlugin.apply(gsap, plugins);

  function whenFontsReady(cb) {
    var called = false;
    function run() {
      if (called) { return; }
      called = true;
      cb();
    }
    var timer = window.setTimeout(run, 400);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.clearTimeout(timer);
        run();
      }).catch(run);
    } else {
      window.clearTimeout(timer);
      run();
    }
  }

  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    /* 1. Hero headline SplitText */
    try {
      var heroTitles = gsap.utils.toArray('[data-split-hero]');
      if (heroTitles.length) {
        whenFontsReady(function () {
          heroTitles.forEach(function (h1) {
            try {
              if (window.SplitText) {
                window.SplitText.create(h1, {
                  type: 'lines',
                  mask: 'lines',
                  autoSplit: true,
                  onSplit: function (self) {
                    if (self.masks && self.masks.length) {
                      self.masks.forEach(function (m) {
                        m.style.paddingBottom = '0.08em';
                        m.style.marginBottom = '-0.08em';
                      });
                    }
                    return gsap.from(self.lines, {
                      yPercent: 105,
                      opacity: 0,
                      duration: 0.72,
                      ease: 'power3.out',
                      stagger: 0.09,
                      clearProps: 'transform,opacity'
                    });
                  }
                });
              } else {
                gsap.from(h1, {
                  opacity: 0, y: 20, duration: 0.65, ease: 'power2.out',
                  clearProps: 'transform,opacity'
                });
              }
            } catch (err) {}
          });
        });
      }
    } catch (e) {}

    /* 2. Reveals de blocos */
    try {
      gsap.utils.toArray('[data-reveal]').forEach(function (el) {
        gsap.fromTo(el, { autoAlpha: 0, y: 24 }, {
          autoAlpha: 1, y: 0, duration: 0.65, ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 89%', once: true }
        });
      });
    } catch (e) {}

    /* 3. Grids com stagger via ScrollTrigger.batch */
    try {
      gsap.utils.toArray('[data-batch-grid]').forEach(function (grid) {
        var items = gsap.utils.toArray(grid.children);
        if (!items.length) { return; }
        gsap.set(items, { autoAlpha: 0, y: 22 });
        ScrollTrigger.batch(items, {
          start: 'top 90%',
          once: true,
          onEnter: function (batch) {
            gsap.to(batch, {
              autoAlpha: 1, y: 0, duration: 0.48, ease: 'power2.out',
              stagger: 0.06, clearProps: 'transform,opacity'
            });
          }
        });
      });
    } catch (e) {}

    /* 4. Count-ups preservando texto final exato */
    try {
      gsap.utils.toArray('[data-countup]').forEach(function (el) {
        var target = parseFloat(el.getAttribute('data-target'));
        if (isNaN(target)) { return; }
        var prefix = el.getAttribute('data-prefix') || '';
        var suffix = el.getAttribute('data-suffix') || '';
        var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        var decSep = el.getAttribute('data-decimal-sep') || '.';
        var finalText = el.textContent;
        var state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: function () {
            var formatted = decimals > 0
              ? state.val.toFixed(decimals).replace('.', decSep)
              : String(Math.round(state.val));
            el.textContent = prefix + formatted + suffix;
          },
          onComplete: function () { el.textContent = finalText; }
        });
      });
    } catch (e) {}

    /* 5. Terminal de assessment (/migracao-vmware-aws/) */
    try {
      gsap.utils.toArray('[data-terminal]').forEach(function (term) {
        var cmdEl = term.querySelector('[data-term-cmd]');
        var cmdText = cmdEl ? (cmdEl.getAttribute('data-term-cmd') || cmdEl.textContent) : '';
        var lines = gsap.utils.toArray(term.querySelectorAll('[data-term-line]'));
        var cursor = term.querySelector('[data-term-cursor]');
        if (lines.length) { gsap.set(lines, { autoAlpha: 0, x: -8 }); }
        if (cursor) { gsap.set(cursor, { autoAlpha: 0 }); }
        if (cmdEl && window.TextPlugin) { cmdEl.textContent = ''; }

        var tl = gsap.timeline({
          scrollTrigger: { trigger: term, start: 'top 92%', once: true }
        });
        tl.from(term, { opacity: 0, y: 20, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity' }, 0);
        if (cmdEl && window.TextPlugin) {
          tl.to(cmdEl, { duration: 0.78, text: cmdText, ease: 'none' }, 0.2);
        }
        if (lines.length) {
          tl.to(lines, {
            autoAlpha: 1, x: 0, duration: 0.32, stagger: 0.14, ease: 'power2.out',
            clearProps: 'transform,opacity'
          }, '+=0.08');
        }
        if (cursor) {
          tl.to(cursor, { autoAlpha: 1, duration: 0.2 }, '+=0.06');
        }
      });
    } catch (e) {}

    /* 6. Painel CoreScale NOC (/msp/) */
    try {
      var noc = document.querySelector('[data-noc-panel]');
      if (noc) {
        var rows = gsap.utils.toArray(noc.querySelectorAll('[data-noc-row]'));
        var nocTl = gsap.timeline({
          scrollTrigger: { trigger: noc, start: 'top 92%', once: true }
        });
        nocTl.from(noc, { opacity: 0, y: 22, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' });
        if (rows.length) {
          nocTl.from(rows, {
            opacity: 0, x: -12, duration: 0.35, stagger: 0.1, ease: 'power2.out',
            clearProps: 'transform,opacity'
          }, '-=0.25');
        }
      }
    } catch (e) {}

    /* 7. Terminal kiro-cli (/ia-generativa/) */
    try {
      var kiro = document.querySelector('[data-kiro-terminal]');
      if (kiro) {
        var logo = kiro.querySelector('[data-kiro-logo]');
        var welcome = kiro.querySelector('[data-kiro-welcome]');
        var mcp = kiro.querySelector('[data-kiro-mcp]');
        var promptEl = kiro.querySelector('[data-kiro-prompt]');
        var mcpTextEl = mcp ? mcp.querySelector('[data-kiro-mcp-text]') : null;
        var mcpFullText = mcpTextEl ? mcpTextEl.textContent : '';

        if (mcpTextEl && window.TextPlugin) { mcpTextEl.textContent = ''; }

        var kTl = gsap.timeline({
          scrollTrigger: { trigger: kiro, start: 'top 92%', once: true }
        });
        kTl.from(kiro, { opacity: 0, y: 18, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' });
        if (logo) {
          kTl.from(logo, { opacity: 0, scale: 0.95, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.22');
        }
        if (welcome) {
          kTl.from(welcome, { opacity: 0, y: 6, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.14');
        }
        if (mcp) {
          kTl.from(mcp, { opacity: 0, duration: 0.16 }, '-=0.08');
          if (mcpTextEl && window.TextPlugin) {
            kTl.to(mcpTextEl, { duration: 0.45, text: mcpFullText, ease: 'none' }, '<');
          }
        }
        if (promptEl) {
          kTl.from(promptEl, { opacity: 0, y: 6, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.05');
        }
      }
    } catch (e) {}

    /* 8. Visual Boleto & Gráfico de Custos (/pagamento-boleto/) */
    try {
      var boletoVis = document.querySelector('[data-boleto-visual]');
      if (boletoVis) {
        var card = boletoVis.querySelector('[data-boleto-card]');
        var panel = boletoVis.querySelector('[data-boleto-panel]');
        var bars = gsap.utils.toArray(boletoVis.querySelectorAll('[data-cost-bar]'));

        var bTl = gsap.timeline({
          scrollTrigger: { trigger: boletoVis, start: 'top 92%', once: true }
        });
        if (card) {
          bTl.from(card, { opacity: 0, y: 26, duration: 0.65, ease: 'power3.out' }, 0);
        }
        if (panel) {
          bTl.from(panel, { opacity: 0, y: 32, duration: 0.6, ease: 'power3.out' }, 0.16);
        }
        if (bars.length) {
          bTl.from(bars, {
            scaleY: 0, transformOrigin: 'bottom center', duration: 0.55,
            stagger: 0.08, ease: 'power2.out', clearProps: 'transform'
          }, 0.28);
        }
      }
    } catch (e) {}
  });

  window.addEventListener('load', function () {
    ScrollTrigger.refresh();
  });
})();
