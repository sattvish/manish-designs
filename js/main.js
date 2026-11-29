/* ===================================================================
 * Manish 1.0.0 - Main JS
 *
 * ------------------------------------------------------------------- */

(function (html) {

    "use strict";

    html.className = html.className.replace(/\bno-js\b/g, '') + ' js ';



    /* Animations
     * -------------------------------------------------- */
    const tl = anime.timeline({
        easing: 'easeInOutCubic',
        duration: 800,
        autoplay: false
    })
        .add({
            targets: '#loader',
            opacity: 0,
            duration: 1000,
            begin: function (anim) {
                window.scrollTo(0, 0);
            }
        })
        .add({
            targets: '#preloader',
            opacity: 0,
            complete: function (anim) {
                document.querySelector("#preloader").style.visibility = "hidden";
                document.querySelector("#preloader").style.display = "none";
            }
        })
        .add({
            targets: '.s-header',
            translateY: [-100, 0],
            opacity: [0, 1]
        }, '-=200')
        .add({
            targets: ['.s-intro .text-pretitle', '.s-intro .text-huge-title'],
            translateX: [100, 0],
            opacity: [0, 1],
            delay: anime.stagger(400)
        })
        .add({
            targets: '.circles span',
            keyframes: [
                { opacity: [0, .3] },
                { opacity: [.3, .1], delay: anime.stagger(100, { direction: 'reverse' }) }
            ],
            delay: anime.stagger(100, { direction: 'reverse' })
        })
        .add({
            targets: '.intro-social li',
            translateX: [-50, 0],
            opacity: [0, 1],
            delay: anime.stagger(100, { direction: 'reverse' })
        })
        .add({
            targets: '.intro-scrolldown',
            translateY: [100, 0],
            opacity: [0, 1]
        }, '-=800');



    /* Preloader
     * -------------------------------------------------- */
    const ssPreloader = function () {

        const preloader = document.querySelector('#preloader');
        if (!preloader) return;

        window.addEventListener('load', function () {
            document.querySelector('html').classList.remove('ss-preload');
            document.querySelector('html').classList.add('ss-loaded');

            document.querySelectorAll('.ss-animated').forEach(function (item) {
                item.classList.remove('ss-animated');
            });

            tl.play();
        });

        // force page scroll position to top at page refresh
        // window.addEventListener('beforeunload' , function () {
        //     // window.scrollTo(0, 0);
        // });

    }; // end ssPreloader


    /* Mobile Menu
     * ---------------------------------------------------- */
    const ssMobileMenu = function () {

        const toggleButton = document.querySelector('.mobile-menu-toggle');
        const mainNavWrap = document.querySelector('.main-nav-wrap');
        const siteBody = document.querySelector("body");

        if (!(toggleButton && mainNavWrap)) return;

        toggleButton.addEventListener('click', function (event) {
            event.preventDefault();
            toggleButton.classList.toggle('is-clicked');
            siteBody.classList.toggle('menu-is-open');
        });

        mainNavWrap.querySelectorAll('.main-nav a').forEach(function (link) {
            link.addEventListener("click", function (event) {

                // at 800px and below
                if (window.matchMedia('(max-width: 800px)').matches) {
                    toggleButton.classList.toggle('is-clicked');
                    siteBody.classList.toggle('menu-is-open');
                }
            });
        });

        window.addEventListener('resize', function () {

            // above 800px
            if (window.matchMedia('(min-width: 801px)').matches) {
                if (siteBody.classList.contains('menu-is-open')) siteBody.classList.remove('menu-is-open');
                if (toggleButton.classList.contains("is-clicked")) toggleButton.classList.remove("is-clicked");
            }
        });

    }; // end ssMobileMenu


    /* Highlight active menu link on pagescroll
     * ------------------------------------------------------ */
    const ssScrollSpy = function () {

        const sections = document.querySelectorAll(".target-section");

        // Add an event listener listening for scroll
        window.addEventListener("scroll", navHighlight);

        function navHighlight() {

            // Get current scroll position
            let scrollY = window.pageYOffset;

            // First, remove all current classes
            document.querySelectorAll(".main-nav li").forEach(function (li) {
                li.classList.remove("current");
            });

            // Loop through sections to get height(including padding and border), 
            // top and ID values for each
            sections.forEach(function (current) {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop - 100;
                const sectionId = current.getAttribute("id");

                /* If our current scroll position enters the space where current section 
                 * on screen is, add .current class to parent element(li) of the corresponding 
                 * navigation link, else remove it. To know which link is active, we use 
                 * sectionId variable we are getting while looping through sections as 
                 * an selector
                 */
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    const activeLink = document.querySelector(".main-nav a[href='#" + sectionId + "']");
                    if (activeLink) {
                        activeLink.parentNode.classList.add("current");
                    }
                }
            });
        }

    }; // end ssScrollSpy


    /* Animate elements if in viewport
     * ------------------------------------------------------ */
    const ssViewAnimate = function () {

        const blocks = document.querySelectorAll("[data-animate-block]");

        window.addEventListener("scroll", viewportAnimation);

        function viewportAnimation() {

            let scrollY = window.pageYOffset;

            blocks.forEach(function (current) {

                const viewportHeight = window.innerHeight;
                const triggerTop = (current.offsetTop + (viewportHeight * .2)) - viewportHeight;
                const blockHeight = current.offsetHeight;
                const blockSpace = triggerTop + blockHeight;
                const inView = scrollY > triggerTop && scrollY <= blockSpace;
                const isAnimated = current.classList.contains("ss-animated");

                if (inView && (!isAnimated)) {
                    anime({
                        targets: current.querySelectorAll("[data-animate-el]"),
                        opacity: [0, 1],
                        translateY: [100, 0],
                        delay: anime.stagger(400, { start: 200 }),
                        duration: 800,
                        easing: 'easeInOutCubic',
                        begin: function (anim) {
                            current.classList.add("ss-animated");
                        }
                    });
                }
            });
        }

    }; // end ssViewAnimate


    /* Swiper
     * ------------------------------------------------------ */
    const ssSwiper = function () {

        const mySwiper = new Swiper('.swiper-container', {

            slidesPerView: 1,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                // when window width is > 400px
                401: {
                    slidesPerView: 1,
                    spaceBetween: 20
                },
                // when window width is > 800px
                801: {
                    slidesPerView: 2,
                    spaceBetween: 32
                },
                // when window width is > 1200px
                1201: {
                    slidesPerView: 2,
                    spaceBetween: 80
                }
            }
        });

    }; // end ssSwiper


    /* Lightbox
     * ------------------------------------------------------ */
    const ssLightbox = function () {

        // Only process links that have internal modal targets (href starting with #)
        const folioLinks = document.querySelectorAll('.folio-list__item-link[href^="#"]');
        const modals = [];

        folioLinks.forEach(function (link) {
            let modalbox = link.getAttribute('href');
            // Check if the modal element exists before creating lightbox
            const modalElement = document.querySelector(modalbox);
            if (modalElement) {
                let instance = basicLightbox.create(
                    modalElement,
                    {
                        onShow: function (instance) {
                            //detect Escape key press
                            document.addEventListener("keydown", function (event) {
                                event = event || window.event;
                                if (event.keyCode === 27) {
                                    instance.close();
                                }
                            });
                        }
                    }
                )
                modals.push(instance);
            }
        });

        folioLinks.forEach(function (link, index) {
            if (modals[index]) { // Only add event listener if modal exists
                link.addEventListener("click", function (event) {
                    event.preventDefault();
                    modals[index].show();
                });
            }
        });

    };  // end ssLightbox


    /* Alert boxes
     * ------------------------------------------------------ */
    const ssAlertBoxes = function () {

        const boxes = document.querySelectorAll('.alert-box');

        boxes.forEach(function (box) {

            box.addEventListener('click', function (event) {
                if (event.target.matches(".alert-box__close")) {
                    event.stopPropagation();
                    event.target.parentElement.classList.add("hideit");

                    setTimeout(function () {
                        box.style.display = "none";
                    }, 500)
                }
            });

        })

    }; // end ssAlertBoxes


    /* Smoothscroll
     * ------------------------------------------------------ */
    const ssMoveTo = function () {

        const easeFunctions = {
            easeInQuad: function (t, b, c, d) {
                t /= d;
                return c * t * t + b;
            },
            easeOutQuad: function (t, b, c, d) {
                t /= d;
                return -c * t * (t - 2) + b;
            },
            easeInOutQuad: function (t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t + b;
                t--;
                return -c / 2 * (t * (t - 2) - 1) + b;
            },
            easeInOutCubic: function (t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t * t + b;
                t -= 2;
                return c / 2 * (t * t * t + 2) + b;
            }
        }

        const triggers = document.querySelectorAll('.smoothscroll');

        const moveTo = new MoveTo({
            tolerance: 0,
            duration: 1000,
            easing: 'easeInOutCubic',
            container: window
        }, easeFunctions);

        triggers.forEach(function (trigger) {
            moveTo.registerTrigger(trigger);
        });

    }; // end ssMoveTo


    /* Theme Toggle (Dark / Light Mode)
     * -------------------------------------------------- */
    const ssThemeToggle = function () {

        const html = document.documentElement;
        const STORAGE_KEY = 'manish-theme';

        // Apply saved preference immediately (before paint)
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'dark') {
            html.setAttribute('data-theme', 'dark');
        }

        // Wire up all .theme-toggle buttons (single button inside nav <ul>)
        document.querySelectorAll('.theme-toggle').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const isDark = html.getAttribute('data-theme') === 'dark';
                if (isDark) {
                    html.removeAttribute('data-theme');
                    localStorage.setItem(STORAGE_KEY, 'light');
                } else {
                    html.setAttribute('data-theme', 'dark');
                    localStorage.setItem(STORAGE_KEY, 'dark');
                }
            });
        });

    }; // end ssThemeToggle


    /* Initialize
     * ------------------------------------------------------ */
    (function ssInit() {

        ssPreloader();
        ssMobileMenu();
        ssScrollSpy();
        ssViewAnimate();
        ssSwiper();
        ssLightbox();
        ssAlertBoxes();
        ssMoveTo();
        ssThemeToggle();

        // Custom Cursor
        const customCursor = document.querySelector('.custom-cursor');
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorRing = document.querySelector('.cursor-ring');

        let mouseX = 0;
        let mouseY = 0;
        let dotX = 0;
        let dotY = 0;
        let ringX = 0;
        let ringY = 0;

        // Update cursor position on mouse move
        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Animate cursor with smooth trailing effect
        function animateCursor() {
            // Smooth movement for dot (faster)
            dotX += (mouseX - dotX) * 0.5;
            dotY += (mouseY - dotY) * 0.5;

            // Smooth movement for ring (slower)
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;

            cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        // Expand ring on hover over interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .btn, input[type="submit"], input[type="reset"], input[type="button"], .folio-list__item-link, .folio-list__proj-link');

        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', function () {
                cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) scale(1.5)`;
                cursorRing.style.opacity = '1';
            });

            element.addEventListener('mouseleave', function () {
                cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) scale(1)`;
                cursorRing.style.opacity = '0.6';
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', function () {
            customCursor.style.opacity = '0';
        });

        // Show cursor when entering window
        document.addEventListener('mouseenter', function () {
            customCursor.style.opacity = '1';
        });

        // Reset links and buttons to default state after click
        document.addEventListener('click', function (e) {
            // Remove focus from clicked element after a short delay
            if (e.target.matches('a, button, .btn, input[type="submit"], input[type="reset"], input[type="button"]')) {
                setTimeout(function () {
                    e.target.blur();
                }, 150);
            }
        });

        // Magnetic Button Effect
        const magneticButtons = document.querySelectorAll('.magnetic-btn');

        magneticButtons.forEach(button => {
            let isHovering = false;
            let animationFrame = null;

            button.addEventListener('mouseenter', function () {
                isHovering = true;
                this.classList.add('magnetic-active');
            });

            button.addEventListener('mouseleave', function () {
                isHovering = false;
                this.classList.remove('magnetic-active');

                // Cancel any pending animation frame
                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                    animationFrame = null;
                }

                // Smooth return to original position
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    if (!isHovering) {
                        this.style.transform = '';
                    }
                }, 100);
            });

            button.addEventListener('mousemove', function (e) {
                if (!isHovering) return;

                // Cancel previous animation frame
                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                }

                animationFrame = requestAnimationFrame(() => {
                    const rect = this.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;

                    const deltaX = e.clientX - centerX;
                    const deltaY = e.clientY - centerY;

                    // Limit the magnetic effect strength and distance
                    const maxDistance = 80;
                    const strength = 0.2;

                    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

                    if (distance < maxDistance) {
                        const moveX = Math.max(-15, Math.min(15, deltaX * strength));
                        const moveY = Math.max(-15, Math.min(15, deltaY * strength));

                        this.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
                    } else {
                        this.style.transform = 'scale(1.05)';
                    }
                });
            });

            // Handle click to prevent weird behavior
            button.addEventListener('click', function () {
                this.style.transform = '';
                setTimeout(() => {
                    if (!isHovering) {
                        this.classList.remove('magnetic-active');
                    }
                }, 200);
            });
        });

        // Copy to Clipboard Function
        window.copyToClipboard = function (text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);

            textarea.select();
            document.execCommand('copy');

            document.body.removeChild(textarea);

            showToast('Email Copied');
        };

        // Toast Notification Function
        window.showToast = function (message) {
            const toast = document.createElement('div');
            toast.className = 'toast-notification';
            toast.textContent = message;

            document.body.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 10);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300);
            }, 3000);
        };

    })();

})(document.documentElement);