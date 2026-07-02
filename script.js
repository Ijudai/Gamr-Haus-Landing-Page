/**
 * GamrHaus Landing Page — Interactive Logic
 * ------------------------------------------
 * Handles:
 *   • Modal open / close (Gamer Waitlist + Corporate Demo)
 *   • FAQ Accordion toggle with smooth max-height transitions
 *   • Smooth-scroll navigation with sticky header offset
 *   • Scroll-reveal entrance animations (IntersectionObserver)
 *   • Mobile hamburger menu toggle
 *   • Header shadow on scroll
 *   • Form capture → console log + success alert
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    //  DOM References
    // ==========================================

    const navLogo           = document.getElementById('nav-logo');
    const navWaitlistBtn    = document.getElementById('nav-waitlist-btn');
    const navLinks          = document.querySelectorAll('.nav-link');
    const navMenu           = document.getElementById('nav-menu');
    const mobileMenuBtn     = document.getElementById('mobile-menu-btn');
    const header            = document.getElementById('main-header');

    const gamerModal        = document.getElementById('gamer-modal');
    const orgModal          = document.getElementById('org-modal');

    const joinRosterBtn     = document.getElementById('join-roster-btn');
    const bookDemoBtn       = document.getElementById('book-demo-btn');
    const talkManagerBtn    = document.getElementById('talk-manager-btn');

    const gamerModalClose   = document.getElementById('gamer-modal-close');
    const orgModalClose     = document.getElementById('org-modal-close');

    const gamerForm         = document.getElementById('gamer-waitlist-form');
    const orgForm           = document.getElementById('org-demo-form');

    const accordionTriggers = document.querySelectorAll('.accordion-trigger');

    // ==========================================
    //  1. MODAL SYSTEM
    // ==========================================

    function openModal(modal) {
        if (!modal) return;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        const firstInput = modal.querySelector('input, select');
        if (firstInput) setTimeout(() => firstInput.focus(), 120);
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Open triggers
    if (joinRosterBtn)   joinRosterBtn.addEventListener('click', () => openModal(gamerModal));
    if (navWaitlistBtn)  navWaitlistBtn.addEventListener('click', () => openModal(gamerModal));
    if (bookDemoBtn)     bookDemoBtn.addEventListener('click', () => openModal(orgModal));
    if (talkManagerBtn)  talkManagerBtn.addEventListener('click', () => openModal(orgModal));

    // Close triggers
    if (gamerModalClose) gamerModalClose.addEventListener('click', () => closeModal(gamerModal));
    if (orgModalClose)   orgModalClose.addEventListener('click', () => closeModal(orgModal));

    // Close on backdrop click
    window.addEventListener('click', (e) => {
        if (e.target === gamerModal) closeModal(gamerModal);
        if (e.target === orgModal)   closeModal(orgModal);
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal(gamerModal);
            closeModal(orgModal);
        }
    });

    // ==========================================
    //  2. FAQ ACCORDION
    // ==========================================

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content    = document.getElementById(trigger.getAttribute('aria-controls'));
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

            // Collapse all other items first (single-open behavior)
            accordionTriggers.forEach(other => {
                if (other !== trigger) {
                    other.setAttribute('aria-expanded', 'false');
                    const otherContent = document.getElementById(other.getAttribute('aria-controls'));
                    if (otherContent) {
                        otherContent.style.maxHeight = '0px';
                        otherContent.style.opacity   = '0';
                        setTimeout(() => otherContent.setAttribute('hidden', 'true'), 300);
                    }
                }
            });

            if (isExpanded) {
                // Collapse this item
                trigger.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = '0px';
                content.style.opacity   = '0';
                setTimeout(() => content.setAttribute('hidden', 'true'), 300);
            } else {
                // Expand this item
                content.removeAttribute('hidden');
                trigger.setAttribute('aria-expanded', 'true');
                requestAnimationFrame(() => {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    content.style.opacity   = '1';
                });
            }
        });
    });

    // ==========================================
    //  3. FORM SUBMISSIONS
    // ==========================================

    // — Gamer Waitlist —
    if (gamerForm) {
        gamerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('gamer-email').value;

            console.log('--- GAMER WAITLIST SUBMISSION ---');
            console.log('Email Address:', email);
            console.log('Timestamp:', new Date().toISOString());
            console.log('---------------------------------');

            alert('Success! Check your email for confirmation.');

            gamerForm.reset();
            closeModal(gamerModal);

            /* ============================================================
               API INTEGRATION PLACEHOLDER — Mailchimp / ConvertKit
               ------------------------------------------------------------
               Replace this comment with a fetch() call to your provider:

               fetch('/api/subscribe-gamer', {
                   method: 'POST',
                   headers: { 'Content-Type': 'application/json' },
                   body: JSON.stringify({ email })
               })
               .then(res => res.json())
               .then(data => console.log('API Response:', data))
               .catch(err => console.error('API Error:', err));
               ============================================================ */
        });
    }

    // — Corporate Org Demo —
    if (orgForm) {
        orgForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submissionData = {
                name:          document.getElementById('org-name').value,
                company:       document.getElementById('org-company').value,
                employeeCount: document.getElementById('org-size').value,
                timestamp:     new Date().toISOString()
            };

            console.log('--- CORPORATE DEMO SUBMISSION ---');
            console.log('Name:', submissionData.name);
            console.log('Company Name:', submissionData.company);
            console.log('Employee Count:', submissionData.employeeCount);
            console.log('Timestamp:', submissionData.timestamp);
            console.log('---------------------------------');

            alert('Success! Check your email for confirmation.');

            orgForm.reset();
            closeModal(orgModal);

            /* ============================================================
               API INTEGRATION PLACEHOLDER — CRM / Calendly / HubSpot
               ------------------------------------------------------------
               Replace this comment with a fetch() call to your webhook:

               fetch('/api/book-demo', {
                   method: 'POST',
                   headers: { 'Content-Type': 'application/json' },
                   body: JSON.stringify(submissionData)
               })
               .then(res => res.json())
               .then(data => console.log('CRM Response:', data))
               .catch(err => console.error('CRM Error:', err));
               ============================================================ */
        });
    }

    // ==========================================
    //  4. SMOOTH SCROLLING & NAVIGATION
    // ==========================================

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const offset = header ? header.offsetHeight : 0;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu after click
            if (navMenu) navMenu.classList.remove('open');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        });
    });

    if (navLogo) {
        navLogo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    //  5. MOBILE HAMBURGER MENU
    // ==========================================

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('open');
        });
    }

    // ==========================================
    //  6. HEADER SHADOW ON SCROLL
    // ==========================================

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // ==========================================
    //  7. SCROLL-REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // animate once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    const browserChrome = document.querySelector('.browser-chrome');
    if (browserChrome) {
        requestAnimationFrame(() => browserChrome.classList.add('visible'));
    }

    // ==========================================
    //  8. SPATIAL SECTION DOTS
    // ==========================================

    const spatialDots = document.querySelectorAll('.spatial-dot');
    const sections = [
        { id: 'top', el: document.querySelector('.hero-section') },
        { id: 'gamers', el: document.getElementById('gamers') },
        { id: 'orgs', el: document.getElementById('orgs') },
        { id: 'faq', el: document.getElementById('faq') }
    ].filter(s => s.el);

    function setActiveDot(sectionId) {
        spatialDots.forEach(dot => {
            dot.classList.toggle('active', dot.dataset.section === sectionId);
        });
    }

    spatialDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            const href = dot.getAttribute('href');
            if (href === '#') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            const target = document.querySelector(href);
            if (target) {
                const offset = header ? header.offsetHeight + 24 : 24;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    if (sections.length > 0 && spatialDots.length > 0) {
        const dotObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const match = sections.find(s => s.el === entry.target);
                    if (match) setActiveDot(match.id);
                }
            });
        }, {
            threshold: 0.35,
            rootMargin: '-20% 0px -55% 0px'
        });

        sections.forEach(s => dotObserver.observe(s.el));
    }
});
