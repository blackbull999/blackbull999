document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // 3. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 4. Scroll Fade-in Animations using Intersection Observer
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 5. Live Status Indicator (OPEN/CLOSED)
    const updateLiveStatus = () => {
        const liveStatusEl = document.getElementById('liveStatus');
        if (!liveStatusEl) return;

        const now = new Date();
        // Get day (0 = Sunday, 1 = Monday ... 6 = Saturday)
        const day = now.getDay();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const currentTime = hours + minutes / 60; // decimal hours

        let isOpen = false;

        if (day !== 0) { // If it's not Sunday
            // Morning: 5:30 AM (5.5) to 10:00 AM (10.0)
            const isMorningSession = currentTime >= 5.5 && currentTime < 10.0;
            // Evening: 4:00 PM (16.0) to 9:30 PM (21.5)
            const isEveningSession = currentTime >= 16.0 && currentTime < 21.5;

            if (isMorningSession || isEveningSession) {
                isOpen = true;
            }
        }

        if (isOpen) {
            liveStatusEl.textContent = '● OPEN NOW';
            liveStatusEl.className = 'status-badge status-open';
        } else {
            liveStatusEl.textContent = '● CLOSED NOW';
            liveStatusEl.className = 'status-badge status-closed';
        }
    };

    // Run status update immediately and then every minute
    updateLiveStatus();
    setInterval(updateLiveStatus, 60000);

    // 6. Carousel indicators for mobile
    const carousel = document.getElementById('testimonialCarousel');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    if (carousel && indicatorsContainer) {
        const cards = carousel.querySelectorAll('.testimonial-card');
        const numCards = cards.length;
        
        const numDots = Math.min(3, numCards);
        const cardsPerDot = Math.max(1, Math.ceil(numCards / numDots));
        
        for(let i=0; i<numDots; i++) {
            const dot = document.createElement('div');
            dot.className = i === 0 ? 'carousel-dot active' : 'carousel-dot';
            dot.addEventListener('click', () => {
                const targetIndex = Math.min(i * cardsPerDot, numCards - 1);
                cards[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            });
            indicatorsContainer.appendChild(dot);
        }

        carousel.addEventListener('scroll', () => {
            const cardIndex = Math.round(carousel.scrollLeft / cards[0].offsetWidth);
            let dotIndex = Math.floor(cardIndex / cardsPerDot);
            if (dotIndex >= numDots) dotIndex = numDots - 1;
            
            const dots = indicatorsContainer.children;
            for(let i=0; i<dots.length; i++) {
                if(dots[i]) dots[i].classList.toggle('active', i === dotIndex);
            }
        });
    }
});

// 7. Live Google Rating Check (Requires API Key & Place ID)
window.initLiveRating = function() {
    // Hidden div required by PlacesService
    const mapDiv = document.createElement('div');
    const service = new google.maps.places.PlacesService(mapDiv);
    
    // NOTE: Add your Google Place ID here
    const placeId = 'YOUR_GOOGLE_PLACE_ID_HERE'; 
    
    if (placeId === 'YOUR_GOOGLE_PLACE_ID_HERE') return;

    service.getDetails({
        placeId: placeId,
        fields: ['rating', 'user_ratings_total']
    }, function(place, status) {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
            if (place.rating) {
                document.querySelectorAll('.dynamic-rating').forEach(el => {
                    el.textContent = place.rating.toFixed(1);
                });
            }
            if (place.user_ratings_total) {
                document.querySelectorAll('.dynamic-reviews-count').forEach(el => {
                    el.textContent = place.user_ratings_total;
                });
            }
        }
    });
};
