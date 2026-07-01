/**
 * Premium Birthday Application Engine
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // UI Core Elements Registry
    const landingScreen = document.getElementById("landing-screen");
    const openSurpriseBtn = document.getElementById("open-surprise-btn");
    const mainContent = document.getElementById("main-content");
    const audio = document.getElementById("birthday-audio");
    const musicBtn = document.getElementById("music-toggle-btn");
    const cake = document.getElementById("birthday-cake");
    const flame = document.getElementById("flame");
    
    // Lightbox Selectors
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.querySelector(".lightbox-close");
    const galleryItems = document.querySelectorAll(".gallery-item");

    // Custom Modal Elements
    const customAlert = document.getElementById("custom-alert");
    const modalMessage = document.getElementById("modal-message");
    const modalCloseBtn = document.getElementById("modal-close-btn");

    // Particle Animation Engine Setup
    const canvas = document.getElementById("effect-canvas");
    const ctx = canvas.getContext("2d");
    let activeParticles = [];
    let animationFrameId = null;
    let canvasMode = "floating"; // 'floating' | 'celebration'

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    /* ==========================================================================
       PARTICLE SYSTEMS PIPELINE
       ========================================================================== */
    class Particle {
        constructor(isCelebration = false) {
            this.isCelebration = isCelebration;
            this.reset();
            if (isCelebration) {
                this.y = window.innerHeight + Math.random() * 50;
                this.x = window.innerWidth * 0.1 + Math.random() * (window.innerWidth * 0.8);
                this.vy = -(Math.random() * 12 + 8); 
                this.vx = Math.random() * 6 - 3;
            }
        }

        reset() {
            this.x = Math.random() * window.innerWidth;
            this.y = this.isCelebration ? window.innerHeight + 10 : Math.random() * window.innerHeight - window.innerHeight;
            this.size = Math.random() * 8 + 4;
            this.color = this.getRandomColor();
            this.shape = Math.random() > 0.4 ? "circle" : "rect";
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 2 - 1;
            
            this.vx = Math.random() * 1.5 - 0.75;
            this.vy = Math.random() * 1.2 + 0.6;
        }

        getRandomColor() {
            const colors = [
                '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', 
                '#f59e0b', '#ef4444', '#f472b6', '#a78bfa'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotationSpeed;

            if (this.isCelebration) {
                this.vy += 0.15; 
            }

            if (this.y > window.innerHeight + 20 || this.x < -20 || this.x > window.innerWidth + 20) {
                if (this.isCelebration) {
                    return false; 
                } else {
                    this.reset();
                }
            }
            return true;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = this.isCelebration ? 5 : 0;
            ctx.shadowColor = this.color;

            if (this.shape === "circle") {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            }
            ctx.restore();
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = activeParticles.length - 1; i >= 0; i--) {
            const particle = activeParticles[i];
            const isAlive = particle.update();
            
            if (!isAlive) {
                activeParticles.splice(i, 1);
            } else {
                particle.draw();
            }
        }

        if (canvasMode === "floating" && activeParticles.length < 45) {
            activeParticles.push(new Particle(false));
        }

        animationFrameId = requestAnimationFrame(animateParticles);
    }

    canvasMode = "floating";
    for(let i = 0; i < 45; i++) {
        activeParticles.push(new Particle(false));
    }
    animateParticles();

    function triggerCelebrationBlast() {
        canvasMode = "celebration";
        for (let i = 0; i < 120; i++) {
            activeParticles.push(new Particle(true));
        }
    }

    /* ==========================================================================
       UX MUTATION INTERACTION LOGIC
       ========================================================================== */

    openSurpriseBtn.addEventListener("click", () => {
        audio.play().then(() => {
            musicBtn.classList.add("playing");
        }).catch(err => {
            console.log("Audio autoplay waiting for user loop.", err);
        });

        landingScreen.style.opacity = "0";
        landingScreen.style.transform = "scale(1.05)";
        
        setTimeout(() => {
            landingScreen.style.display = "none";
            mainContent.classList.remove("hidden");
            setTimeout(() => {
                mainContent.classList.add("reveal");
            }, 50);
        }, 1000);

        triggerCelebrationBlast();
    });

    musicBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            musicBtn.classList.add("playing");
        } else {
            audio.pause();
            musicBtn.classList.remove("playing");
        }
    });

    function showCustomAlert(text) {
        modalMessage.innerText = text;
        customAlert.classList.remove("hidden");
    }

    modalCloseBtn.addEventListener("click", () => {
        customAlert.classList.add("hidden");
    });

    customAlert.addEventListener("click", (e) => {
        if(e.target === customAlert) customAlert.classList.add("hidden");
    });

    // Cake Mechanics
    cake.addEventListener("click", () => {
        flame.style.display = "none";
        
        triggerCelebrationBlast();
        setTimeout(triggerCelebrationBlast, 300);
        setTimeout(triggerCelebrationBlast, 600);

        setTimeout(() => {
            showCustomAlert("Happy Birthday! Wishing you endless happiness, success, and beautiful memories. ❤️");
        }, 850);
    });

    // Lightbox Gallery Core Logic
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const imageElement = item.querySelector("img");
            if(imageElement) {
                 lightboxImg.src = imageElement.currentSrc || imageElement.src;
            }
            lightbox.classList.remove("hidden");
            setTimeout(() => {
                lightbox.classList.add("show");
            }, 10);
        });
    });

    function closeLightbox() {
        lightbox.classList.remove("show");
        setTimeout(() => {
            lightbox.classList.add("hidden");
            lightboxImg.src = ""; 
        }, 400);
    }

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeLightbox();
            customAlert.classList.add("hidden");
        }
    });
});