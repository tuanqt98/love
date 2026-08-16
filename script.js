document.addEventListener('DOMContentLoaded', () => {
    // Background Hearts Generation
    const heartsBg = document.getElementById('hearts-bg');
    const createHeart = () => {
        const heart = document.createElement('i');
        heart.classList.add('fas', 'fa-heart', 'floating-heart');
        
        // Random properties
        const size = Math.random() * 15 + 10; // 10px to 25px
        const left = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const colors = ['#F8BBD0', '#FFD6E7', '#ffffff'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        heart.style.fontSize = `${size}px`;
        heart.style.left = `${left}%`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.color = color;

        heartsBg.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    };

    // Create hearts periodically
    setInterval(createHeart, 800);
    for(let i=0; i<10; i++) setTimeout(createHeart, i*300);

    // Audio Control
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;

    // Check if audio plays successfully
    bgMusic.volume = 0.3;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
            musicToggle.style.color = '#ccc';
        } else {
            bgMusic.play();
            musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
            musicToggle.style.color = 'var(--pink-dark)';
        }
        isPlaying = !isPlaying;
    });

    // Envelope Open logic
    const openBtn = document.getElementById('open-btn');
    const envelope = document.getElementById('envelope');
    const openingScreen = document.getElementById('opening-screen');
    const mainContent = document.getElementById('main-content');

    openBtn.addEventListener('click', () => {
        envelope.classList.add('open');
        openBtn.style.display = 'none';
        
        // Attempt to play music
        bgMusic.play().then(() => {
            isPlaying = true;
            musicToggle.classList.remove('hidden');
        }).catch(e => console.log("Audio autoplay prevented"));

        setTimeout(() => {
            openingScreen.classList.remove('active');
            openingScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            mainContent.classList.add('active'); // Added to ensure it displays as flex
            
            // Start message sequence
            startMessageSequence();
        }, 1000);
    });

    // Message Sequence (Typewriter effect simulator via opacity)
    const startMessageSequence = () => {
        const msgs = [];
        for (let i = 1; i <= 5; i++) {
            msgs.push(document.getElementById(`msg-${i}`));
        }
        const msg6 = document.getElementById('msg-6');

        let delay = 0;
        msgs.forEach((msg, index) => {
            setTimeout(() => {
                msg.classList.add('show-text');
                
                // Scroll to keep text in view
                msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, delay);
            delay += 2500; // 2.5s per line
        });

        setTimeout(() => {
            msg6.classList.add('show-confession');
            msg6.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Unhide sections after messages finish
            setTimeout(() => {
                document.getElementById('memories').classList.remove('hidden');
                document.getElementById('timeline').classList.remove('hidden');
                document.getElementById('letter').classList.remove('hidden');
                document.getElementById('final-confession').classList.remove('hidden');
                document.getElementById('site-footer').classList.remove('hidden');
            }, 1000);
        }, delay + 1000);
    };

    // Scroll Animations for sections and timeline items
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Re-observe elements when they become visible in DOM
    const observeElements = setInterval(() => {
        const sections = document.querySelectorAll('.section:not(.hidden)');
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        if(sections.length > 1) {
            sections.forEach(sec => scrollObserver.observe(sec));
            timelineItems.forEach(item => scrollObserver.observe(item));
            clearInterval(observeElements);
        }
    }, 1000);

    // Button interactions
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes');
    const btnContainer = document.querySelector('.action-buttons');
    let noClickCount = 0;

    btnNo.addEventListener('touchstart', moveNoButton);
    btnNo.addEventListener('mouseover', moveNoButton);

    function moveNoButton(e) {
        e.preventDefault();
        noClickCount++;
        
        if (noClickCount >= 3) {
            btnNo.innerText = "Hay là đồng ý đi mà 🥺";
        }
        
        const containerRect = btnContainer.getBoundingClientRect();
        
        // Random position within a safe radius
        const randomX = (Math.random() - 0.5) * 150;
        const randomY = (Math.random() - 0.5) * 150;
        
        btnNo.style.position = 'absolute';
        btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }

    // Success Action
    btnYes.addEventListener('click', () => {
        const successModal = document.getElementById('success-modal');
        successModal.classList.remove('hidden');
        
        // Play Confetti
        fireConfetti();
    });

    // Hug Action
    const btnHug = document.getElementById('btn-hug');
    const hugAnimation = document.getElementById('hug-animation');

    btnHug.addEventListener('click', () => {
        btnHug.style.display = 'none';
        hugAnimation.classList.remove('hidden');
        
        // Confetti burst for hug
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFD6E7', '#E78FB3']
        });
    });

    // Confetti Function
    function fireConfetti() {
        var duration = 5 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1002 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#FFD6E7', '#F8BBD0', '#E78FB3']
            }));
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#FFD6E7', '#F8BBD0', '#E78FB3']
            }));
        }, 250);
    }
});
