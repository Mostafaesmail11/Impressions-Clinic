/* =======================================================
   IMPRESSIONS CLINIC — main.js
   Nav, language toggle, scroll reveal, mobile menu, scrollspy
   ======================================================= */

(() => {
    'use strict';

    const $  = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    /* ---------- Header scroll state ---------- */
    const header = $('#siteHeader');
    const onScroll = () => {
        if (window.scrollY > 60) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu ---------- */
    const menuToggle = $('#menuToggle');
    const mobileMenu = $('#mobileMenu');
    const closeMenu = () => {
        document.body.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };
    const openMenu = () => {
        document.body.classList.add('menu-open');
        menuToggle.setAttribute('aria-expanded', 'true');
        mobileMenu.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    menuToggle.addEventListener('click', () => {
        document.body.classList.contains('menu-open') ? closeMenu() : openMenu();
    });

    $$('#mobileMenu a').forEach(a => a.addEventListener('click', closeMenu));

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && document.body.classList.contains('menu-open')) {
            closeMenu();
        }
    });

    /* ---------- Language toggle (EN ⇄ AR) ---------- */
    const html = document.documentElement;
    const LANG_KEY = 'impressions-lang';

    const applyLang = (lang) => {
        const isAr = lang === 'ar';
        html.setAttribute('lang', isAr ? 'ar' : 'en');
        html.setAttribute('dir',  isAr ? 'rtl' : 'ltr');

        $$('[data-en]').forEach(el => {
            const val = isAr ? el.getAttribute('data-ar') : el.getAttribute('data-en');
            if (val != null) el.innerHTML = val;
        });

        $$('.lang-toggle-label').forEach(el => {
            el.textContent = isAr ? 'English' : 'العربية';
        });

        $$('[data-placeholder-en]').forEach(el => {
            const val = isAr ? el.getAttribute('data-placeholder-ar') : el.getAttribute('data-placeholder-en');
            if (val != null) el.placeholder = val;
        });

        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    };

    // Apply saved preference
    let savedLang = 'en';
    try { savedLang = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) { /* ignore */ }
    if (savedLang === 'ar') applyLang('ar');

    $$('.lang-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const currentIsAr = html.getAttribute('dir') === 'rtl';
            applyLang(currentIsAr ? 'en' : 'ar');
        });
    });

    /* ---------- Scrollspy (active nav link) ---------- */
    const sections = $$('main section[id]');
    const navLinks = $$('.nav-links a');

    const setActive = (id) => {
        navLinks.forEach(a => {
            const href = a.getAttribute('href');
            if (href === '#' + id) a.classList.add('active');
            else a.classList.remove('active');
        });
    };

    if ('IntersectionObserver' in window) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

        sections.forEach(s => spyObserver.observe(s));
    }

    /* ---------- Scroll reveal ---------- */
    const revealTargets = $$('.legacy-grid, .treatment-card, .experience-figure, .experience-text, .visit-content, .visit-map, .story, .section-header, .footer-grid');
    revealTargets.forEach(el => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
        const revealObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

        revealTargets.forEach(el => revealObs.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('is-visible'));
    }

    /* ---------- Smooth scroll with header offset ---------- */
    $$('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.length <= 1) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const offset = 90;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

})();
