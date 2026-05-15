        (function() {
        // ============ SET CURRENT YEAR ============
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // ============ MOBILE MENU ============
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIconOpen = document.getElementById('menuIconOpen');
        const menuIconClose = document.getElementById('menuIconClose');
        const mobileLinks = document.querySelectorAll('[data-mobile-link]');
        let menuOpen = false;

        function openMenu() {
            menuOpen = true;
            mobileMenu.classList.remove('hidden');
            mobileMenu.setAttribute('aria-hidden', 'false');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
            menuIconOpen.classList.add('hidden');
            menuIconClose.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            mobileMenuBtn.focus();
        }

        function closeMenu() {
            menuOpen = false;
            mobileMenu.classList.add('hidden');
            mobileMenu.setAttribute('aria-hidden', 'true');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
            document.body.style.overflow = '';
        }

        mobileMenuBtn.addEventListener('click', () => {
            if (menuOpen) closeMenu();
            else openMenu();
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });

        // Close mobile menu on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuOpen) {
                closeMenu();
                mobileMenuBtn.focus();
            }
        });

        // ============ NAVBAR SCROLL EFFECT ============
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 80) {
                navbar.style.backgroundColor = 'rgba(9, 9, 11, 0.85)';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.webkitBackdropFilter = 'blur(20px)';
                navbar.style.borderBottom = '1px solid rgba(63, 63, 70, 0.5)';
            } else {
                navbar.style.backgroundColor = 'transparent';
                navbar.style.backdropFilter = 'none';
                navbar.style.webkitBackdropFilter = 'none';
                navbar.style.borderBottom = 'none';
            }
            lastScroll = currentScroll;
        });

        // ============ SCROLL REVEAL ============
        const revealSections = document.querySelectorAll('.reveal-section');
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.15,
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealSections.forEach(section => {
            revealObserver.observe(section);
        });

        // ============ COUNTER ANIMATION ============
        const counterElements = document.querySelectorAll('.counter-value');
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'));
                    const duration = 2000;
                    const startTime = performance.now();
                    const startVal = 0;

                    function updateCounter(timestamp) {
                        const elapsed = timestamp - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.round(startVal + (target - startVal) * eased);
                        el.textContent = current + (target >= 100 ? '+' : '');
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            el.textContent = target + (target >= 100 ? '+' : '');
                        }
                    }
                    requestAnimationFrame(updateCounter);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counterElements.forEach(el => counterObserver.observe(el));

        // ============ TESTIMONIAL CAROUSEL ============
        const carouselTrack = document.getElementById('carouselTrack');
        const carouselPrev = document.getElementById('carouselPrev');
        const carouselNext = document.getElementById('carouselNext');
        const slides = carouselTrack.querySelectorAll('[role="group"]');
        let currentSlide = 0;
        const totalSlides = slides.length;
        let autoSlideInterval;

        function goToSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            currentSlide = index;
            carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        carouselNext.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
        carouselPrev.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 6000);
        }
        autoSlideInterval = setInterval(nextSlide, 6000);

        // Keyboard navigation for carousel
        const carouselRegion = document.getElementById('testimonialCarousel');
        carouselRegion.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                resetAutoSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                resetAutoSlide();
            }
        });

        // ============ GSAP ANIMATIONS (if GSAP loaded, with reduced motion respect) ============
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
            gsap.registerPlugin(ScrollTrigger);

            // Hero floating elements subtle parallax
            gsap.to('.animate-drift', {
                y: -30,
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                },
            });

            // Timeline items staggered reveal
            const timelineItems = document.querySelectorAll('[data-timeline-item]');
            timelineItems.forEach((item, i) => {
                gsap.fromTo(item, { opacity: 0, x: i % 2 === 0 ? -30 : 30 }, {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                });
            });
        }

        // ============ FORM SUBMISSION ============
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Message Sent ✓';
            submitBtn.style.backgroundColor = '#10b981';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 3000);
        });

        // ============ SMOOTH SCROLL FOR ALL ANCHOR LINKS ============
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Set focus to the target for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            });
        });

        console.log('%c Haris Rehman — Executive Portfolio %c Ready ',
            'color: #f59e0b; font-size: 18px; font-weight: bold;',
            'color: #10b981; font-size: 14px;');
        console.log('%c WCAG 2 AA Compliant · Accessible · Premium',
            'color: #d4d4d8; font-size: 12px;');
    })();
