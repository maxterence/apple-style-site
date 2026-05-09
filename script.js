/* ============================================
   Nova Pro — Animations & Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // Intersection Observer for scroll animations
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // ============================================
    // Performance bars animation
    // ============================================
    const perfObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target.querySelector('.perf-bar-fill');
                if (fill) {
                    const width = fill.dataset.width;
                    setTimeout(() => {
                        fill.style.width = width + '%';
                    }, 300);
                }
                perfObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.perf-bar').forEach(bar => {
        perfObserver.observe(bar);
    });

    // ============================================
    // Counter animation
    // ============================================
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                const duration = 2000;
                const start = performance.now();

                const animate = (now) => {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(target * eased);
                    if (progress < 1) requestAnimationFrame(animate);
                };

                requestAnimationFrame(animate);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => {
        counterObserver.observe(el);
    });

    // ============================================
    // Feature card mouse tracking
    // ============================================
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', x + '%');
            card.style.setProperty('--mouse-y', y + '%');
        });
    });

    // ============================================
    // Color ring selector
    // ============================================
    document.querySelectorAll('.color-ring').forEach(ring => {
        ring.addEventListener('click', () => {
            document.querySelectorAll('.color-ring').forEach(r => r.classList.remove('active'));
            ring.classList.add('active');
            
            const color = ring.style.getPropertyValue('--ring-color');
            const phoneInner = document.querySelector('.showcase-phone-inner');
            if (phoneInner && color) {
                phoneInner.style.background = `linear-gradient(180deg, ${color}, ${adjustColor(color, -30)})`;
            }
        });
    });

    function adjustColor(hex, amount) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.min(255, Math.max(0, (num >> 16) + amount));
        const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
        const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
        return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
    }

    // ============================================
    // Parallax on scroll
    // ============================================
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                
                // Hero parallax
                const hero = document.querySelector('.hero-content');
                if (hero) {
                    hero.style.transform = `translateY(${scrollY * 0.3}px)`;
                    hero.style.opacity = 1 - scrollY / 800;
                }

                // Phone parallax
                const phone = document.querySelector('.phone-mockup');
                if (phone) {
                    phone.style.transform = `rotateY(${-5 + scrollY * 0.02}deg) rotateX(${5 - scrollY * 0.01}deg) translateY(${-scrollY * 0.1}px)`;
                }

                // Nav background
                const nav = document.querySelector('.nav');
                if (nav) {
                    if (scrollY > 50) {
                        nav.style.background = 'rgba(0, 0, 0, 0.9)';
                    } else {
                        nav.style.background = 'rgba(0, 0, 0, 0.8)';
                    }
                }

                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================================
    // Smooth scroll for nav links
    // ============================================
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================================
    // Tilt effect on hero 3D
    // ============================================
    const hero3d = document.querySelector('.hero-3d');
    if (hero3d) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            const phone = document.querySelector('.phone-mockup');
            if (phone && window.scrollY < window.innerHeight) {
                phone.style.transform = `rotateY(${-5 + x}deg) rotateX(${5 - y}deg)`;
            }
        });
    }

    // ============================================
    // Bento items hover glow
    // ============================================
    document.querySelectorAll('.bento-item').forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            item.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(41, 151, 255, 0.08), var(--bg-secondary) 50%)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.background = 'var(--bg-secondary)';
        });
    });

    // ============================================
    // CTA button ripple
    // ============================================
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255,255,255,0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple keyframe
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to { transform: scale(4); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // Typing effect for hero subtitle
    // ============================================
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const text = subtitle.innerHTML;
        subtitle.innerHTML = '';
        subtitle.style.opacity = '1';
        
        let i = 0;
        const type = () => {
            if (i < text.length) {
                if (text[i] === '<') {
                    const end = text.indexOf('>', i);
                    subtitle.innerHTML += text.substring(i, end + 1);
                    i = end + 1;
                } else {
                    subtitle.innerHTML += text[i];
                    i++;
                }
                setTimeout(type, 30);
            }
        };
        
        setTimeout(type, 1000);
    }

    console.log('✦ Nova Pro — Website loaded');
});
