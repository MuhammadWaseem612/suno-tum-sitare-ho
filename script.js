/**
 * BIRTHDAY SURPRISE ENGINE
 * Built specifically for: Fatima tu Zahra
 * Celebration Date: 6th July
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupFloatingEffects();
    setupEventHandlers();
}

/* ==========================================================================
   FLOATING ELEMENTS CONTROLLER (Hearts, Balloons, Sparkles Physics)
   ========================================================================== */
function setupFloatingEffects() {
    const container = document.getElementById('floating-elements');
    const items = ['🎈', '❤️', '✨', '🌸', '⭐', '💖'];
    const maxItems = 35; // Balances gorgeous visual depth with CPU performance

    for (let i = 0; i < maxItems; i++) {
        createFloatingElement(container, items);
    }
}

function createFloatingElement(container, items) {
    const element = document.createElement('div');
    element.className = 'floating-element';
    element.innerText = items[Math.floor(Math.random() * items.length)];
    
    // Randomize initial physical vectors
    element.style.left = `${Math.random() * 100}vw`;
    element.style.delay = `${Math.random() * 8}s`;
    element.style.animationDelay = `${Math.random() * 8}s`;
    
    // Vary the floating speed for cinematic parallax effect
    const duration = 6 + Math.random() * 6;
    element.style.animationDuration = `${duration}s`;
    
    // Random sizes
    element.style.fontSize = `${12 + Math.random() * 24}px`;

    container.appendChild(element);

    // Dynamic continuous recycling loop
    element.addEventListener('animationiteration', () => {
        element.style.left = `${Math.random() * 100}vw`;
    });
}

/* ==========================================================================
   INTERACTION AND SOUND CORE LOGIC
   ========================================================================== */
function setupEventHandlers() {
    const openBtn = document.getElementById('open-surprise-btn');
    const landingScreen = document.getElementById('landing-screen');
    const mainContent = document.getElementById('main-content');
    const music = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const cake = document.getElementById('birthday-cake');

    // 1. Unveil Surprise Transition
    openBtn.addEventListener('click', () => {
        landingScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        
        // Attempt immediate music playback (Browsers require user interaction rule handled here)
        playMusic(music, musicToggle);
        
        // Throw initial celebratory welcome confetti explosion
        triggerConfettiCascade();
    });

    // 2. Continuous Audio Management Engine
    musicToggle.addEventListener('click', () => {
        if (music.paused) {
            playMusic(music, musicToggle);
        } else {
            pauseMusic(music, musicToggle);
        }
    });

    // 3. Cake Interaction Engine
    cake.addEventListener('click', () => {
        // Extinguish Flame graphic
        const flame = cake.querySelector('.flame');
        if (flame) flame.style.display = 'none';

        // Trigger premium celebration environment script
        triggerConfettiCascade();
        openPopup();
    });
}

function playMusic(audioElement, toggleButton) {
    audioElement.play().then(() => {
        toggleButton.classList.add('playing');
    }).catch(err => console.log("Audio play delayed due to device configurations. User can tap token manually."));
}

function pauseMusic(audioElement, toggleButton) {
    audioElement.pause();
    toggleButton.classList.remove('playing');
}

/* ==========================================================================
   DYNAMIC PROGRAMMATICAL CONFETTI SYSTEM (No Third-Party Scripts Required)
   ========================================================================== */
function triggerConfettiCascade() {
    const colors = ['#ec4899', '#f472b6', '#fbcfe8', '#d4af37', '#fff'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = `${6 + Math.random() * 8}px`;
        confetti.style.height = `${6 + Math.random() * 12}px`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.top = `-20px`;
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '12000';
        confetti.style.pointerEvents = 'none';
        
        // Apply sophisticated directional physics via custom animations
        const fallingDuration = 2 + Math.random() * 3;
        const driftTrajectory = (Math.random() - 0.5) * 200;
        
        confetti.style.transition = `transform ${fallingDuration}s linear, opacity ${fallingDuration}s ease-out`;
        document.body.appendChild(confetti);

        // Execute animation frame sequence forcing repaint
        setTimeout(() => {
            confetti.style.transform = `translate(${driftTrajectory}px, ${window.innerHeight + 50}px) rotate(${Math.random() * 360}deg)`;
            confetti.style.opacity = '0';
        }, 50);

        // Clean memory instantly after graphic lifetime ends
        setTimeout(() => {
            confetti.remove();
        }, fallingDuration * 1000);
    }
}

/* ==========================================================================
   LIGHTBOX SYSTEM (PHOTO GALLERY VIEWER)
   ========================================================================== */
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    // Graceful Fallback check if local image isn't placed yet
    const sampleImages = {
        'images/photo1.jpg': 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000',
        'images/photo2.jpg': 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1000',
        'images/photo3.jpg': 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000',
        'images/photo4.jpg': 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=1000'
    };

    lightboxImg.src = imageSrc;
    lightboxImg.onerror = function() {
        this.src = sampleImages[imageSrc] || 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000';
    };

    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

/* ==========================================================================
   FINAL SURPRISE POPUP MODAL SYSTEM
   ========================================================================== */
function openPopup() {
    document.getElementById('surprise-popup').classList.add('active');
}

function closePopup() {
    document.getElementById('surprise-popup').classList.remove('active');
    // Bring back cake candle flame for reuse loop
    const flame = document.querySelector('.flame');
    if (flame) flame.style.display = 'block';
}