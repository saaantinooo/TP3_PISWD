document.addEventListener("DOMContentLoaded", () => {
    // ---- Carousel Logic ----
    const carousel = document.querySelector('.carousel');
    const carouselSlides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    
    // Initial setup
    updateIndicators();

    function changeSlide(direction) {
        currentSlide += direction;
        
        if (currentSlide >= carouselSlides.length) {
            currentSlide = 0;
        } else if (currentSlide < 0) {
            currentSlide = carouselSlides.length - 1;
        }
        
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
        updateIndicators();
    }

    function updateIndicators() {
        indicators.forEach((ind, index) => {
            if(index === currentSlide) {
                ind.classList.add('active');
            } else {
                ind.classList.remove('active');
            }
        });
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => changeSlide(1));
        prevBtn.addEventListener('click', () => changeSlide(-1));
    }

    // Allow indicator click to change slide
    indicators.forEach((ind, index) => {
        ind.addEventListener('click', () => {
            currentSlide = index;
            carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
            updateIndicators();
        });
    });

    // ---- Gallery Fullscreen Logic ----
    const gallery = document.querySelector('.gallery');
    const fullscreenOverlay = document.getElementById('fullscreen-overlay');
    const fullscreenImage = document.getElementById('fullscreen-image');
    const closeFullscreenBtn = document.getElementById('close-fullscreen');

    if(gallery && fullscreenOverlay && fullscreenImage && closeFullscreenBtn) {
        gallery.addEventListener('click', (e) => {
            // Check if clicked element or parent is gallery-item
            const item = e.target.closest('.gallery-item');
            if (item) {
                const img = item.querySelector('img');
                if(img) {
                    fullscreenImage.src = img.src;
                    fullscreenOverlay.style.display = 'flex';
                }
            }
        });

        closeFullscreenBtn.addEventListener('click', () => {
            fullscreenOverlay.style.display = 'none';
        });

        // Close when clicking outside image
        fullscreenOverlay.addEventListener('click', (e) => {
            if(e.target === fullscreenOverlay) {
                fullscreenOverlay.style.display = 'none';
            }
        });
    }

    // ---- Mode Toggle Logic ----
    const modeToggle = document.getElementById('mode-toggle');
    const body = document.body;

    if(modeToggle) {
        modeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const icon = modeToggle.querySelector('i');
            if(body.classList.contains('dark-mode')) {
                icon.className = 'fa-solid fa-sun';
            } else {
                icon.className = 'fa-solid fa-moon';
            }
        });
    }

    // ---- Music Toggle Logic ----
    const backgroundMusic = document.getElementById('background-music');
    const musicToggle = document.getElementById('music-toggle');
    
    // Attempt auto-play might not work without interaction, handled via click instead to be safe.
    if(backgroundMusic) {
        backgroundMusic.volume = 0.5;
    }

    if(musicToggle && backgroundMusic) {
        musicToggle.addEventListener('click', () => {
            const icon = musicToggle.querySelector('i');
            
            if (backgroundMusic.paused) {
                // Try to play
                backgroundMusic.play().then(() => {
                    icon.className = 'fa-solid fa-pause';
                }).catch(err => console.log('Autoplay prevented', err));
            } else {
                backgroundMusic.pause();
                icon.className = 'fa-solid fa-music';
            }
        });
    }
});