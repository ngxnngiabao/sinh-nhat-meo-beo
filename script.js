let musicStarted = false;

function playMusic() {
    if (!musicStarted) {
        const audio = document.getElementById('bgMusic');
        audio.volume = 0.4;
        
        audio.play().catch(error => {
            console.log("Trình duyệt chặn phát nhạc tự động: ", error);
        });
        
        musicStarted = true;
    }
}

function nextScene(sceneId) {
    playMusic();
    
    const currentScene = document.querySelector('.scene.active');
    currentScene.classList.remove('active');

    setTimeout(() => {
        const nextScene = document.getElementById('scene' + sceneId);
        nextScene.classList.add('active');
        
        if(sceneId === 3) {
            runConfetti();
        }
    }, 600);
}

function blowCandle() {
    const flame = document.getElementById('flame');
    const wishMessage = document.getElementById('wish-message');
    
    if (!flame.classList.contains('out')) {
        flame.classList.add('out');
        wishMessage.style.opacity = 1;
        fireworks();
    }
}

const noBtn = document.getElementById('noBtn');
if (noBtn) {
    noBtn.addEventListener('mouseover', function() {
        if(window.innerWidth > 600) {
            const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
            const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
            
            noBtn.style.position = 'fixed';
            noBtn.style.left = x + 'px';
            noBtn.style.top = y + 'px';
        }
    });
}

function runConfetti() {
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
    });
}

function fireworks() {
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random()*0.2 + 0.1, y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random()*0.2 + 0.7, y: Math.random() - 0.2 } }));
    }, 250);
}

let score = 0;
const targetScore = 5;
let gameInterval;

function nextScene(sceneId) {
    playMusic();
    
    const currentScene = document.querySelector('.scene.active');
    if(currentScene) currentScene.classList.remove('active');

    setTimeout(() => {
        const next = document.getElementById('scene' + sceneId);
        if(next) next.classList.add('active');

        if (sceneId === 'game') {
            startGame();
        }
        if (sceneId === 3) {
             runConfetti();
        }
    }, 600);
}

function startGame() {
    score = 0;
    updateScore();
    const mouse = document.getElementById('mouse');
    
    mouse.style.top = "50%";
    mouse.style.left = "50%";
    mouse.style.display = "block";

    gameInterval = setInterval(moveMouse, 700);
}

function moveMouse() {
    const gameArea = document.getElementById('game-area');
    const mouse = document.getElementById('mouse');
    
    const maxLeft = gameArea.clientWidth - mouse.clientWidth;
    const maxTop = gameArea.clientHeight - mouse.clientHeight;

    const newLeft = Math.random() * maxLeft;
    const newTop = Math.random() * maxTop;

    mouse.style.left = newLeft + 'px';
    mouse.style.top = newTop + 'px';
}

function catchMouse() {
    score++;
    updateScore();
    
    
    moveMouse();

    if (score >= targetScore) {
        endGame();
    }
}

function updateScore() {
    document.getElementById('score-board').innerText = `Đã bắt: ${score}/${targetScore}`;
}

function endGame() {
    clearInterval(gameInterval); // Dừng chuột chạy
    const mouse = document.getElementById('mouse');
    mouse.style.display = 'none'; // Ẩn chuột
    
    const gameArea = document.getElementById('game-area');
    gameArea.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%;">
            <h2 style="color:#4caf50; font-family:'Mali'; margin-bottom:15px;">Giỏi quá! 😻</h2>
            <button class="btn yes-btn" onclick="nextScene(3)">Nhận phần thưởng thôi! 🎁</button>
        </div>
    `;
}