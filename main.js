document.addEventListener('DOMContentLoaded', () => {
    
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');
    const html = document.documentElement;

    const toggleTheme = () => {
        html.classList.toggle('dark');
    };

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', () => {
        toggleTheme();
        toggleMenu(); // Close menu after toggle on mobile
    });


    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg');
            header.classList.replace('h-[80px]', 'h-[64px]');
        } else {
            header.classList.remove('shadow-lg');
            header.classList.replace('h-[64px]', 'h-[80px]');
        }
    });

    // Mobile Menu
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => mobileMenu.classList.remove('-translate-y-full'), 10);
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.add('-translate-y-full');
            setTimeout(() => mobileMenu.classList.add('hidden'), 500);
            document.body.style.overflow = '';
        }
    };

    menuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => link.addEventListener('click', () => {
        if (isMenuOpen) toggleMenu();
    }));

    // Intersection Observer (Fade in)
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.obs-target').forEach(el => observer.observe(el));

    // Parallax Effect for Liquid Background
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
    let requestId = null;
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        targetX = (e.clientX / windowWidth) - 0.5;
        targetY = (e.clientY / windowHeight) - 0.5;
    });

    function animateParallax() {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        parallaxLayers.forEach(layer => {
            const speed = parseFloat(layer.getAttribute('data-speed'));
            const x = currentX * 1000 * speed;
            const y = currentY * 1000 * speed;
            layer.style.transform = `translate(${x}px, ${y}px)`;
        });
        requestId = requestAnimationFrame(animateParallax);
    }
    animateParallax();

    // Real Interactive Layout Switcher
    const filterButtons = document.querySelectorAll('.layout-filter-btn');
    const layoutCards = document.querySelectorAll('.layout-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const activeFilter = btn.getAttribute('data-filter');

            // Style active/inactive filter buttons
            filterButtons.forEach(b => {
                b.classList.remove('bg-primary', 'border-primary', 'text-white');
                b.classList.add('bg-transparent', 'border-primary/30', 'dark:border-white/30', 'text-primary', 'dark:text-white', 'hover:bg-primary/10', 'dark:hover:bg-white/10');
            });
            
            btn.classList.add('bg-primary', 'border-primary', 'text-white');
            btn.classList.remove('bg-transparent', 'border-primary/30', 'dark:border-white/30', 'text-primary', 'dark:text-white', 'hover:bg-primary/10', 'dark:hover:bg-white/10');

            // Step 1: Smoothly fade out current cards
            layoutCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(15px)';
            });

            // Step 2: Swap visibility and fade back in
            setTimeout(() => {
                layoutCards.forEach(card => {
                    const cardRooms = card.getAttribute('data-rooms');
                    if (cardRooms === activeFilter) {
                        card.classList.remove('hidden');
                        void card.offsetWidth;
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            }, 300);
        });
    });
});

function scrollToContact() {
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
}

// Form Submit Handler
function handleFormSubmit(event) {
    event.preventDefault();
    const form = document.getElementById('lead-form');
    const successMsg = document.getElementById('success-msg');
    
    form.style.opacity = '0';
    form.style.transform = 'scale(0.95)';
    form.style.transition = 'all 0.4s ease';
    
    setTimeout(() => {
        form.classList.add('hidden');
        successMsg.classList.remove('hidden');
        successMsg.classList.add('flex', 'fade-in-up', 'visible');
    }, 400);
}

// Quiz Logic
function validateAndGoToStep(currentStep, nextStep) {
    const stepEl = document.getElementById(`step-${currentStep}`);
    const hasSelection = stepEl.querySelector('.quiz-option.selected') !== null;
    const errorEl = document.getElementById(`error-step-${currentStep}`);

    if (hasSelection) {
        if(errorEl) errorEl.classList.add('hidden');
        goToStep(nextStep);
    } else {
        if(errorEl) {
            errorEl.classList.remove('hidden');
        }
    }
}

function goToStep(stepNumber) {
    document.querySelectorAll('.quiz-step').forEach(step => step.classList.remove('active'));
    document.getElementById(`step-${stepNumber}`).classList.add('active');
    
    const progressMap = {1: '25%', 2: '50%', 3: '75%', 4: '100%'};
    document.getElementById('quiz-progress').style.width = progressMap[stepNumber] || '100%';
}

function handleQuizSubmit(event) {
    event.preventDefault();
    document.querySelectorAll('.quiz-step').forEach(step => step.classList.remove('active'));
    document.getElementById('step-success').classList.add('active');
}

document.querySelectorAll('.quiz-step').forEach(step => {
    const options = step.querySelectorAll('.quiz-option');
    const errorEl = step.querySelector('[id^="error-step-"]');

    options.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            options.forEach(sib => {
                sib.classList.remove('selected', 'border-primary', 'bg-primary/5', 'dark:border-white', 'dark:bg-white/10');
                sib.classList.add('border-primary/20', 'dark:border-white/20');
            });
            this.classList.remove('border-primary/20', 'dark:border-white/20');
            this.classList.add('selected', 'border-primary', 'bg-primary/5', 'dark:border-white', 'dark:bg-white/10');

            if(errorEl) {
                errorEl.classList.add('hidden');
            }
        });
    });
});
