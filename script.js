/* ==========================================================================
   STAR'S 15TH BIRTHDAY - JAVASCRIPT ENGINE
   Includes: Paper Note Disappear, Floating Hearts Background,
   Pink Chrome Dino Runner Game, Happy Birthday Web Audio Synth, and Mic Cake Blowing.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. PAPER NOTE OPENING OVERLAY
       ========================================================================== */
    const introOverlay = document.getElementById('intro-note-overlay');
    const openNoteBtn = document.getElementById('open-note-btn');
    const mainApp = document.getElementById('main-app');

    function openNote() {
        introOverlay.classList.add('fade-out');
        setTimeout(() => {
            introOverlay.style.display = 'none';
            mainApp.classList.remove('hidden-initial');
            startHeartsAnimation();
            initDinoGame();
        }, 500);
    }

    openNoteBtn.addEventListener('click', openNote);
    document.querySelector('.paper-note').addEventListener('click', openNote);


    /* ==========================================================================
       2. FLOATING HEARTS BACKGROUND CANVAS
       ========================================================================== */
    const heartsCanvas = document.getElementById('hearts-canvas');
    const hCtx = heartsCanvas.getContext('2d');
    let hearts = [];

    function resizeHeartsCanvas() {
        heartsCanvas.width = window.innerWidth;
        heartsCanvas.height = window.innerHeight;
    }

    function initHearts() {
        hearts = [];
        const count = 25;
        const symbols = ['💖', '💕', '🌸', '✨', '🌷'];
        for (let i = 0; i < count; i++) {
            hearts.push({
                x: Math.random() * heartsCanvas.width,
                y: Math.random() * heartsCanvas.height + heartsCanvas.height,
                size: Math.random() * 16 + 14,
                symbol: symbols[Math.floor(Math.random() * symbols.length)],
                speedY: Math.random() * 1.2 + 0.5,
                speedX: Math.sin(Math.random() * Math.PI) * 0.5,
                alpha: Math.random() * 0.6 + 0.4
            });
        }
    }

    function startHeartsAnimation() {
        resizeHeartsCanvas();
        initHearts();

        function animateHearts() {
            hCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
            hearts.forEach(h => {
                h.y -= h.speedY;
                h.x += Math.sin(h.y * 0.02) * 0.6;

                if (h.y < -30) {
                    h.y = heartsCanvas.height + 20;
                    h.x = Math.random() * heartsCanvas.width;
                }

                hCtx.font = `${h.size}px sans-serif`;
                hCtx.globalAlpha = h.alpha;
                hCtx.fillText(h.symbol, h.x, h.y);
            });
            requestAnimationFrame(animateHearts);
        }
        animateHearts();
    }

    window.addEventListener('resize', resizeHeartsCanvas);


    /* ==========================================================================
       3. PINK OFFLINE CHROME DINO RUNNER GAME
       ========================================================================== */
    const dinoCanvas = document.getElementById('dino-canvas');
    const dCtx = dinoCanvas.getContext('2d');
    const dinoScoreEl = document.getElementById('dino-score');
    const dinoJumpBtn = document.getElementById('dino-jump-btn');
    const gameOverOverlay = document.getElementById('game-over-overlay');
    const gameWinOverlay = document.getElementById('game-win-overlay');
    const restartGameBtn = document.getElementById('restart-game-btn');
    const scrollToCakeBtn = document.getElementById('scroll-to-cake-btn');
    const finalScoreText = document.getElementById('final-score-text');

    let dino = { x: 50, y: 120, w: 32, h: 36, vy: 0, gravity: 0.7, jumping: false };
    let obstacles = [];
    let score = 0;
    let gameLoop = null;
    let isGameOver = false;
    let hasReached100 = false;
    let obstacleTimer = 0;

    function initDinoGame() {
        score = 0;
        isGameOver = false;
        dino.y = 120;
        dino.vy = 0;
        dino.jumping = false;
        obstacles = [];
        dinoScoreEl.textContent = '0';
        gameOverOverlay.classList.add('hidden');
        gameWinOverlay.classList.add('hidden');

        if (gameLoop) cancelAnimationFrame(gameLoop);
        runGameLoop();
    }

    function jump() {
        if (!dino.jumping && !isGameOver) {
            dino.vy = -12;
            dino.jumping = true;
        }
    }

    function drawDino() {
        // Draw Cute Pink T-Rex Dinosaur
        dCtx.fillStyle = '#FF85A2';
        
        // Body
        dCtx.beginPath();
        dCtx.roundRect(dino.x, dino.y + 10, dino.w, dino.h - 10, 8);
        dCtx.fill();

        // Head
        dCtx.beginPath();
        dCtx.roundRect(dino.x + 10, dino.y, 22, 18, 6);
        dCtx.fill();

        // Eye
        dCtx.fillStyle = '#FFF';
        dCtx.beginPath();
        dCtx.arc(dino.x + 24, dino.y + 6, 3, 0, Math.PI * 2);
        dCtx.fill();
        dCtx.fillStyle = '#222';
        dCtx.beginPath();
        dCtx.arc(dino.x + 25, dino.y + 6, 1.5, 0, Math.PI * 2);
        dCtx.fill();

        // Cheeks
        dCtx.fillStyle = '#FFC0CB';
        dCtx.beginPath();
        dCtx.arc(dino.x + 20, dino.y + 11, 2.5, 0, Math.PI * 2);
        dCtx.fill();

        // Cute Bow on Head
        dCtx.fillStyle = '#FF537C';
        dCtx.beginPath();
        dCtx.arc(dino.x + 12, dino.y - 2, 3, 0, Math.PI * 2);
        dCtx.arc(dino.x + 18, dino.y - 2, 3, 0, Math.PI * 2);
        dCtx.fill();

        // Legs
        dCtx.fillStyle = '#FF6584';
        const legOffset = Math.sin(Date.now() * 0.02) * 4;
        dCtx.fillRect(dino.x + 6, dino.y + dino.h - 4, 6, 8 + (dino.jumping ? 0 : legOffset));
        dCtx.fillRect(dino.x + 20, dino.y + dino.h - 4, 6, 8 - (dino.jumping ? 0 : legOffset));
    }

    function drawObstacles() {
        obstacles.forEach(obs => {
            // Draw Cute Pastel Pink Cactus / Present
            dCtx.fillStyle = '#D8F3DC';
            dCtx.beginPath();
            dCtx.roundRect(obs.x, obs.y, obs.w, obs.h, 6);
            dCtx.fill();
            dCtx.strokeStyle = '#52B788';
            dCtx.lineWidth = 2;
            dCtx.stroke();

            // Flower on Top of Cactus
            dCtx.fillStyle = '#FFC0CB';
            dCtx.beginPath();
            dCtx.arc(obs.x + obs.w / 2, obs.y, 4, 0, Math.PI * 2);
            dCtx.fill();
        });
    }

    function updatePhysics() {
        // Dino Jump Physics
        dino.vy += dino.gravity;
        dino.y += dino.vy;

        if (dino.y >= 120) {
            dino.y = 120;
            dino.vy = 0;
            dino.jumping = false;
        }

        // Spawn Obstacles
        obstacleTimer++;
        if (obstacleTimer > 80 + Math.random() * 60) {
            obstacles.push({
                x: dinoCanvas.width,
                y: 128,
                w: 18 + Math.random() * 8,
                h: 28 + Math.random() * 12
            });
            obstacleTimer = 0;
        }

        // Move Obstacles & Check Collisions
        for (let i = obstacles.length - 1; i >= 0; i--) {
            let obs = obstacles[i];
            obs.x -= 5.5 + score * 0.02; // Speed increases slightly

            // AABB Collision Detection
            if (
                dino.x < obs.x + obs.w &&
                dino.x + dino.w > obs.x &&
                dino.y < obs.y + obs.h &&
                dino.y + dino.h > obs.y
            ) {
                endGame();
            }

            // Passed Obstacle
            if (obs.x + obs.w < 0) {
                obstacles.splice(i, 1);
                score += 5;
                dinoScoreEl.textContent = score;

                // Reached 100 Score Reward!
                if (score >= 100 && !hasReached100) {
                    hasReached100 = true;
                    winGame();
                }
            }
        }
    }

    function runGameLoop() {
        dCtx.clearRect(0, 0, dinoCanvas.width, dinoCanvas.height);

        // Draw Ground Line
        dCtx.strokeStyle = '#FFC0CB';
        dCtx.lineWidth = 3;
        dCtx.beginPath();
        dCtx.moveTo(0, 156);
        dCtx.lineTo(dinoCanvas.width, 156);
        dCtx.stroke();

        if (!isGameOver) {
            updatePhysics();
            drawDino();
            drawObstacles();
            gameLoop = requestAnimationFrame(runGameLoop);
        }
    }

    function endGame() {
        isGameOver = true;
        finalScoreText.textContent = `Score: ${score}`;
        gameOverOverlay.classList.remove('hidden');
    }

    function winGame() {
        gameWinOverlay.classList.remove('hidden');
        playHappyBirthdaySong();
    }

    // Controls
    dinoJumpBtn.addEventListener('click', jump);
    dinoCanvas.addEventListener('click', jump);
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'ArrowUp') {
            e.preventDefault();
            jump();
        }
    });

    restartGameBtn.addEventListener('click', initDinoGame);
    scrollToCakeBtn.addEventListener('click', () => {
        document.getElementById('cake-section').scrollIntoView({ behavior: 'smooth' });
    });


    /* ==========================================================================
       4. HAPPY BIRTHDAY SONG SYNTHESIZER (WEB AUDIO API)
       ========================================================================== */
    const playSongBtn = document.getElementById('play-song-btn');
    let audioCtx = null;

    // Notes for "Happy Birthday to You"
    const happyBirthdayNotes = [
        { note: 261.63, dur: 0.35 }, { note: 261.63, dur: 0.35 }, { note: 293.66, dur: 0.7 }, { note: 261.63, dur: 0.7 }, { note: 349.23, dur: 0.7 }, { note: 329.63, dur: 1.2 },
        { note: 261.63, dur: 0.35 }, { note: 261.63, dur: 0.35 }, { note: 293.66, dur: 0.7 }, { note: 261.63, dur: 0.7 }, { note: 392.00, dur: 0.7 }, { note: 349.23, dur: 1.2 },
        { note: 261.63, dur: 0.35 }, { note: 261.63, dur: 0.35 }, { note: 523.25, dur: 0.7 }, { note: 440.00, dur: 0.7 }, { note: 349.23, dur: 0.7 }, { note: 329.63, dur: 0.7 }, { note: 293.66, dur: 1.0 },
        { note: 466.16, dur: 0.35 }, { note: 466.16, dur: 0.35 }, { note: 440.00, dur: 0.7 }, { note: 349.23, dur: 0.7 }, { note: 392.00, dur: 0.7 }, { note: 349.23, dur: 1.4 }
    ];

    function playHappyBirthdaySong() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        let timeOffset = audioCtx.currentTime;

        happyBirthdayNotes.forEach(item => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(item.note, timeOffset);

            gain.gain.setValueAtTime(0, timeOffset);
            gain.gain.linearRampToValueAtTime(0.15, timeOffset + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, timeOffset + item.dur);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(timeOffset);
            osc.stop(timeOffset + item.dur);

            timeOffset += item.dur + 0.05;
        });
    }

    playSongBtn.addEventListener('click', playHappyBirthdaySong);


    /* ==========================================================================
       5. INTERACTIVE 15-CANDLE CAKE & MIC BLOWING ENGINE
       ========================================================================== */
    const candlesContainer = document.getElementById('candles-container');
    const wishCard = document.getElementById('wish-card');
    const relightBtn = document.getElementById('relight-btn');
    const micBlowBtn = document.getElementById('mic-blow-btn');
    let candlesLeft = 15;

    function buildCandles() {
        candlesContainer.innerHTML = '';
        candlesLeft = 15;
        wishCard.classList.add('hidden');

        for (let i = 0; i < 15; i++) {
            const candle = document.createElement('div');
            candle.className = 'candle';
            candle.innerHTML = `
                <div class="wick"></div>
                <div class="flame"></div>
            `;
            candle.addEventListener('click', () => blowOutCandle(candle));
            candlesContainer.appendChild(candle);
        }
    }

    function blowOutCandle(candleEl) {
        if (!candleEl.classList.contains('blown-out')) {
            candleEl.classList.add('blown-out');
            candlesLeft--;

            if (candlesLeft === 0) {
                setTimeout(() => {
                    wishCard.classList.remove('hidden');
                    playHappyBirthdaySong();
                }, 300);
            }
        }
    }

    relightBtn.addEventListener('click', buildCandles);

    // Mic blow listener
    micBlowBtn.addEventListener('click', async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            micBlowBtn.textContent = '🎤 Blow into Mic!';
            micBlowBtn.style.background = '#D8F3DC';

            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const analyzer = audioCtx.createAnalyser();
            const mic = audioCtx.createMediaStreamSource(stream);
            mic.connect(analyzer);
            analyzer.fftSize = 256;

            const dataArray = new Uint8Array(analyzer.frequencyBinCount);

            function checkBlow() {
                analyzer.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
                let avg = sum / dataArray.length;

                if (avg > 40 && candlesLeft > 0) {
                    const activeCandles = document.querySelectorAll('.candle:not(.blown-out)');
                    if (activeCandles.length > 0) {
                        const randomCandle = activeCandles[Math.floor(Math.random() * activeCandles.length)];
                        blowOutCandle(randomCandle);
                    }
                }
                requestAnimationFrame(checkBlow);
            }
            checkBlow();
        } catch (e) {
            alert('Mic permission denied. Tap candles to blow them out!');
        }
    });

    buildCandles();

});
