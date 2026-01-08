// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.main-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    }
    
    lastScroll = currentScroll;
});

// Active nav link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    let scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav);

// Glitch effect for hero text (subtle)
const glitchText = document.querySelector('.glitch-text');

if (glitchText) {
    setInterval(() => {
        if (Math.random() > 0.95) {
            glitchText.style.transform = `translateX(${Math.random() * 4 - 2}px)`;
            setTimeout(() => {
                glitchText.style.transform = 'translateX(0)';
            }, 50);
        }
    }, 3000);
}

// Parallax effect for hero section
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const heroVisual = document.querySelector('.hero-visual');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${rate}px)`;
    }
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${rate * 0.3}px)`;
    }
});

// Intersection Observer for fade-in animations (fallback)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements that should fade in
document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    observer.observe(el);
});

// Cursor trail effect (optional - uncomment to enable)
/*
const cursorDot = document.createElement('div');
cursorDot.className = 'cursor-dot';
document.body.appendChild(cursorDot);

document.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
});
*/

// Add dynamic year to footer
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.main-footer p');
if (footerText) {
    footerText.textContent = `© ${currentYear} MJ. Built with passion and caffeine.`;
}

// Console easter egg
console.log('%c👋 Hey there!', 'color: #00ff88; font-size: 20px; font-weight: bold;');
console.log('%cLike what you see? Let\'s connect!', 'color: #00d4ff; font-size: 14px;');
console.log('%cEmail: your.email@example.com', 'color: #a0a0a0; font-size: 12px;');

// Project card hover effect enhancement
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = '#00ff88';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = '#333333';
    });
});

// Typing effect for code block (runs once on load)
const codeBlock = document.querySelector('.code-block code');
if (codeBlock) {
    const originalText = codeBlock.innerHTML;
    codeBlock.innerHTML = '';
    
    let index = 0;
    const typingSpeed = 10;
    
    function typeCode() {
        if (index < originalText.length) {
            // Add character by character, preserving HTML tags
            const char = originalText.charAt(index);
            if (char === '<') {
                const closeTag = originalText.indexOf('>', index);
                codeBlock.innerHTML += originalText.substring(index, closeTag + 1);
                index = closeTag + 1;
            } else {
                codeBlock.innerHTML += char;
                index++;
            }
            setTimeout(typeCode, typingSpeed);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeCode, 1000);
}

// Mobile menu toggle (if you want to add a hamburger menu later)
function initMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const header = document.querySelector('.main-header');
    
    // Create mobile menu button
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-toggle';
    menuButton.innerHTML = '☰';
    menuButton.setAttribute('aria-label', 'Toggle menu');
    
    // Only show on mobile
    if (window.innerWidth <= 768) {
        header.querySelector('.header-content').appendChild(menuButton);
        nav.classList.add('mobile-nav');
        
        menuButton.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuButton.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
        });
        
        // Close menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuButton.innerHTML = '☰';
            });
        });
    }
}

// Initialize mobile menu on load and resize
window.addEventListener('load', initMobileMenu);
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const nav = document.querySelector('.main-nav');
        nav.classList.remove('mobile-nav', 'active');
        const menuButton = document.querySelector('.mobile-menu-toggle');
        if (menuButton) menuButton.remove();
    } else {
        initMobileMenu();
    }
});

// Preload optimization
window.addEventListener('load', () => {
    // Add loaded class for any additional animations
    document.body.classList.add('loaded');
    
    // Log performance
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`%cPage loaded in ${pageLoadTime}ms`, 'color: #00ff88; font-size: 12px;');
    }
});
