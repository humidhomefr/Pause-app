document.addEventListener('DOMContentLoaded', () => {
    const circle = document.getElementById('circle');
    const instruction = document.getElementById('instruction');
    const circleContainer = document.querySelector('.circle-container');

    // Config: 4-7-8 Breathing
    const TIMES = {
        inhale: 4000,
        hold: 7000,
        exhale: 8000
    };

    // Text map
    const TEXTS = {
        inhale: "Inhale",
        hold: "Hold",
        exhale: "Exhale"
    };

    function startBreathing() {
        // Initial text fade in
        instruction.textContent = "Get Ready...";
        instruction.classList.add('visible');

        // Start first cycle after a brief pause
        setTimeout(() => {
            runCycle();
        }, 2000);
    }

    function runCycle() {
        // INHALE
        setPhase('inhale');

        setTimeout(() => {
            // HOLD
            setPhase('hold');

            setTimeout(() => {
                // EXHALE
                setPhase('exhale');

                setTimeout(() => {
                    // LOOP
                    runCycle();
                }, TIMES.exhale);

            }, TIMES.hold);

        }, TIMES.inhale);
    }

    function setPhase(phase) {
        // Remove all phase classes from circle AND body
        circle.classList.remove('inhale', 'hold', 'exhale');
        document.body.classList.remove('inhale', 'hold', 'exhale');

        // Force reflow
        void circle.offsetWidth;

        // Add new phase class
        circle.classList.add(phase);
        document.body.classList.add(phase);

        // Update Text with simplified logic for layout stability
        instruction.classList.remove('visible');

        setTimeout(() => {
            instruction.textContent = TEXTS[phase];
            instruction.classList.add('visible');
        }, 300); // Wait for fade out
    }

    // Stars Logic
    function createStars() {
        const universe = document.getElementById('universe');
        const starCount = 150;

        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.classList.add('star');

            // Random Position
            const x = Math.random() * 100;
            const y = Math.random() * 100;

            // Random Size
            const size = Math.random() * 2 + 0.5; // 0.5px to 2.5px

            // Random Duration
            const duration = Math.random() * 3 + 2; // 2s to 5s

            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.setProperty('--duration', `${duration}s`);
            star.style.opacity = Math.random(); // Random starting opacity

            universe.appendChild(star);
        }
    }

    function spawnShootingStar() {
        const universe = document.getElementById('universe');
        const star = document.createElement('div');
        star.classList.add('shooting-star');

        // Random Start Position (Top/Left emphasis)
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * (window.innerHeight / 2); // Mostly top half

        star.style.left = `${startX}px`;
        star.style.top = `${startY}px`;

        // Random Size variation
        const scale = Math.random() * 0.5 + 0.8;
        star.style.transform = `scale(${scale})`;

        universe.appendChild(star);

        // Cleanup after animation
        setTimeout(() => {
            star.remove();
        }, 3000);

        // Schedule next one
        scheduleNextShootingStar();
    }

    function scheduleNextShootingStar() {
        // Random delay between 5s and 15s
        const delay = Math.random() * 10000 + 5000;
        setTimeout(spawnShootingStar, delay);
    }

    // Start App
    createStars();
    scheduleNextShootingStar();
    // startBreathing(); // Moved to start button logic

    // Welcome Screen Logic
    const startBtn = document.getElementById('start-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const app = document.getElementById('app');
    const bgMusic = document.getElementById('bg-music');

    startBtn.addEventListener('click', () => {
        // Fade out welcome
        welcomeScreen.classList.add('fade-out');

        // Start Music with fade in
        bgMusic.volume = 0;
        bgMusic.play().then(() => {
            // Fade in
            let vol = 0;
            const interval = setInterval(() => {
                if (vol < 0.4) { // Max volume 0.4
                    vol += 0.02;
                    bgMusic.volume = vol;
                } else {
                    bgMusic.volume = 0.4; // Ensure set
                    clearInterval(interval);
                }
            }, 200);
        }).catch(e => console.log("Audio play failed:", e));

        // Wait for transition
        setTimeout(() => {
            welcomeScreen.style.display = 'none';

            // Fade in app
            app.classList.remove('hidden-initially');

            // Trigger circle entrance animation
            circleContainer.classList.add('animate-entry');

            // Start Breathing Loop
            setTimeout(() => {
                startBreathing();
            }, 1000); // Slight delay for smoothness

        }, 1500); // Match CSS transition duration
    });

    // Modal Logic
    const modal = document.getElementById('info-modal');
    const infoBtn = document.getElementById('info-btn');
    const closeBtn = document.getElementById('close-modal');

    // Mute Logic
    const muteBtn = document.getElementById('mute-btn');
    const iconSoundOn = document.getElementById('icon-sound-on');
    const iconSoundOff = document.getElementById('icon-sound-off');

    muteBtn.addEventListener('click', () => {
        if (bgMusic.muted) {
            bgMusic.muted = false;
            iconSoundOn.classList.remove('hidden');
            iconSoundOff.classList.add('hidden');
        } else {
            bgMusic.muted = true;
            iconSoundOn.classList.add('hidden');
            iconSoundOff.classList.remove('hidden');
            // Also reset opacity for consistency if faded out
        }
    });

    infoBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
});
