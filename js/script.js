document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Set current year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        const startYear = 2025;
        const currentYear = new Date().getFullYear();
        yearEl.textContent = startYear === currentYear ? `${startYear}` : `${startYear}–${currentYear}`;
    }

    // Typed.js initialization
    const typedEl = document.getElementById('typed');
    if (typedEl && typeof Typed === 'function') {
        new Typed('#typed', {
            strings: [
                'Frontend Developer',
                'Backend Engineer',
                'Full Stack Developer',
                'UI/UX Enthusiast'
            ],
            typeSpeed: prefersReducedMotion ? 0 : 50,
            backSpeed: prefersReducedMotion ? 0 : 30,
            loop: !prefersReducedMotion
        });
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        const setMenuOpen = (isOpen) => {
            mobileMenu.classList.toggle('hidden', !isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        };

        menuToggle.addEventListener('click', () => setMenuOpen(true));
        if (menuClose) {
            menuClose.addEventListener('click', () => setMenuOpen(false));
        }

        // Close menu via event delegation when clicking any link
        mobileMenu.addEventListener('click', (e) => {
            if (e.target.closest('a')) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                setMenuOpen(false);
            }
        });
    }

    // Initialize particles.js if element exists and motion is allowed
    const particlesEl = document.getElementById('particles-js');
    if (particlesEl && typeof particlesJS === 'function' && !prefersReducedMotion) {
        const particleCount = window.innerWidth < 768 ? 40 : 80;
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: particleCount,
                    density: { enable: true, value_area: 800 }
                },
                color: { value: '#9f7aea' },
                shape: { type: 'circle' },
                opacity: { value: 0.5 },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#9f7aea',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    out_mode: 'out'
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: { opacity: 1 }
                    },
                    push: { particles_nb: 4 }
                }
            },
            retina_detect: true
        });
    }

    // GSAP animations
    if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        gsap.from('header', {
            duration: 1,
            y: -50,
            opacity: 0,
            ease: 'power3.out'
        });

        const heroTargets = [
            { selector: 'section:first-of-type h1', delay: 0.3 },
            { selector: 'section:first-of-type h2', delay: 0.6 },
            { selector: 'section:first-of-type div', delay: 0.9 }
        ];
        heroTargets.forEach(({ selector, delay }) => {
            if (document.querySelector(selector)) {
                gsap.from(selector, {
                    duration: 1,
                    y: 50,
                    opacity: 0,
                    delay,
                    ease: 'power3.out'
                });
            }
        });

        // Animate subsequent sections on scroll (skip hero to avoid conflicting animations)
        if (typeof ScrollTrigger !== 'undefined') {
            document.querySelectorAll('section:not(:first-of-type)').forEach((section) => {
                gsap.from(section, {
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out'
                });
            });
        }
    }
});