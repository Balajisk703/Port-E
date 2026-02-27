// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            let headerOffset = 80;
            // For contact section, scroll further to show contact details
            if (targetId === '#contact') {
                // Check if mobile (screen width < 768px)
                if (window.innerWidth < 768) {
                    headerOffset = 100; // Smaller header on mobile
                } else {
                    headerOffset = 250;
                }
            }
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Back to top functionality
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const formInputs = this.querySelectorAll('.form-input');
        const submitBtn = this.querySelector('.btn-send');

        // Simple validation
        let isValid = true;
        formInputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff0000';
            } else {
                input.style.borderColor = '';
            }
        });

        if (!isValid) {
            alert('Please fill in all required fields.');
            return;
        }

        // Show loading state
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = 'SENDING...';
        submitBtn.disabled = true;

        const formData = new FormData(this);

        try {
            // Using FormSubmit.co for better reliability
            const response = await fetch('https://formsubmit.co/ajax/balajisk703@gmail.com', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Show custom modal instead of alert
                const modal = document.getElementById('successModal');
                const video = document.getElementById('successVideo');

                modal.classList.add('show');
                video.currentTime = 0;
                video.play();

                this.reset();
            } else {
                alert('Oops! There was a problem submitting your form.');
            }
        } catch (error) {
            alert('Oops! There was a problem submitting your form.');
        } finally {
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// Modal closing logic
const modal = document.getElementById('successModal');
const closeModal = document.querySelector('.close-modal');

if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.classList.remove('show');
        const video = document.getElementById('successVideo');
        video.pause();
        video.currentTime = 0;
    });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        const video = document.getElementById('successVideo');
        video.pause();
        video.currentTime = 0;
    }
});

// Add active state to navigation links on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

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

window.addEventListener('scroll', highlightNavLink);

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--accent-purple) !important;
    }
    #backToTop {
        transition: opacity 0.3s ease, visibility 0.3s ease;
    }
    .back-to-top-arrow {
        transition: transform 0.3s ease;
        animation: arrowBounce 2s ease-in-out infinite;
    }
    .back-to-top:hover .back-to-top-arrow {
        transform: translateY(-3px);
    }
`;
document.head.appendChild(style);

// Fade in animation on scroll (optional enhancement)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in effect
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Video hover and scroll-play functionality
const portfolioThumbnails = document.querySelectorAll('.portfolio-thumbnail');

// Intersection Observer for mobile "Autoplay" (Play when in view)
const videoObserverOptions = {
    threshold: 0.5 // Play when 50% of the video is visible
};

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('.portfolio-video');
        if (!video) return;

        if (entry.isIntersecting) {
            // Play when scrolled into view
            video.play().catch(() => { });
        } else {
            // Pause when scrolled out of view
            video.pause();
        }
    });
}, videoObserverOptions);

portfolioThumbnails.forEach(thumbnail => {
    const video = thumbnail.querySelector('.portfolio-video');

    // Start observing each thumbnail for scroll-play
    videoObserver.observe(thumbnail);

    if (video) {
        video.muted = true;

        // Hover to play (Desktop)
        thumbnail.addEventListener('mouseenter', () => {
            video.play().catch(() => { });
        });

        thumbnail.addEventListener('mouseleave', () => {
            video.pause();
        });

        // Click to toggle (Manual control)
        thumbnail.addEventListener('click', (e) => {
            e.preventDefault();
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });
    }
});

// "Warming up" videos on first interaction (required by some mobile browsers)
const unlockVideos = () => {
    const allVideos = document.querySelectorAll('.portfolio-video');
    allVideos.forEach(v => {
        const p = v.play();
        if (p !== undefined) {
            p.then(() => v.pause()).catch(() => { });
        }
    });
    document.removeEventListener('touchstart', unlockVideos);
    document.removeEventListener('mousedown', unlockVideos);
};
document.addEventListener('touchstart', unlockVideos, { passive: true });
document.addEventListener('mousedown', unlockVideos);

// Hamburger Menu Functionality
const hamburgerMenu = document.querySelector('.hamburger-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (hamburgerMenu && mobileMenu) {
    // Toggle mobile menu
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking nav links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !hamburgerMenu.contains(e.target) && mobileMenu.classList.contains('active')) {
            hamburgerMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Audio Toggle Functionality
document.querySelectorAll('.audio-toggle').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Find the video in the same container
        const container = button.closest('.portfolio-thumbnail, .featured-video-container');
        const video = container.querySelector('video');
        
        if (!video) return;
        
        // Toggle mute state
        if (video.muted) {
            video.muted = false;
            video.play().catch(() => {});
            button.querySelector('.icon-muted').style.display = 'none';
            button.querySelector('.icon-sound').style.display = 'block';
        } else {
            video.muted = true;
            button.querySelector('.icon-muted').style.display = 'block';
            button.querySelector('.icon-sound').style.display = 'none';
        }
    });
});
