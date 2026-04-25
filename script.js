document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect / Glassmorphism interaction
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Scroll Animations
    // Select all elements that have reveal classes
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 3. Mobile Menu Toggle 
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    mobileMenuBtn.addEventListener('click', () => {
        // Toggle mobile menu logic here. 
        // For this static version, we'll just toggle the hamburger animation.
        const spans = mobileMenuBtn.querySelectorAll('span');
        mobileMenuBtn.classList.toggle('active');
        
        if (mobileMenuBtn.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -4px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // 4. Subtle Parallax effect on Hero Image based on mouse movement
    const heroBg = document.querySelector('.hero-bg');
    const hero = document.querySelector('.hero');
    
    if (heroBg && hero && window.innerWidth > 900) {
        hero.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;  
            
            // Move background slightly opposite to mouse
            heroBg.style.transform = `translate(-${x * 15}px, -${y * 15}px) scale(1.05)`;
        });
        
        hero.addEventListener('mouseleave', () => {
            heroBg.style.transform = 'translate(0, 0) scale(1.05)';
        });
    }
});
