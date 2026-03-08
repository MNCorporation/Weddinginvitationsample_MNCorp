document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Ambient Falling Petals
    const ambientContainer = document.getElementById('ambient-container');
    const createPetal = () => {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize size, position, duration, and delay
        const size = Math.random() * 15 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 5 + 8;
        const delay = Math.random() * 5;
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${left}vw`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        
        // Z-Index: 5 (behind glass box) or 15 (in front of glass box)
        petal.style.zIndex = Math.random() > 0.5 ? 5 : 15;
        
        ambientContainer.appendChild(petal);
        
        // Remove petal after it falls and recreate to keep DOM light
        setTimeout(() => {
            petal.remove();
        }, (duration + delay) * 1000);
    };

    // Create initial petals
    for (let i = 0; i < 30; i++) {
        createPetal();
    }
    
    // Continuously generate
    setInterval(createPetal, 400);

    // 2. Auto-scroll from Hero to Countdown after 8 seconds
    setTimeout(() => {
        const comingSoonSection = document.getElementById('coming-soon');
        if (window.scrollY < 100) { // Only auto-scroll if user hasn't scrolled far already
            comingSoonSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 8000);

    // 3. Countdown Timer (Target: Feb 14, 2030)
    const countdownDate = new Date("Feb 14, 2030 19:00:00").getTime();
    
    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    };
    
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 4. Scroll Reveal Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // 5. Gallery Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            lightboxImg.src = item.src;
            lightbox.style.display = 'flex';
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });

    // 6. RSVP Form Submission
    const rsvpForm = document.getElementById('rsvp-form');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // PLEASE DEPLOY APP SCRIPT AND REPLACE URL BELOW
            const scriptURL = "YOUR_GOOGLE_SCRIPT_URL";
            
            if (scriptURL === "YOUR_GOOGLE_SCRIPT_URL") {
                alert("Please replace YOUR_GOOGLE_SCRIPT_URL with your actual Apps Script Web App URL in main.js");
                return;
            }

            fetch(scriptURL, {
                method: "POST",
                body: new FormData(rsvpForm)
            }).then(response => {
                document.getElementById("rsvp-success-message").style.display = "block";
                rsvpForm.reset();
            }).catch(error => {
                console.error('Error!', error.message);
                alert('There was an error sending your RSVP. Please try again later.');
            });
        });
    }

});
