let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let score = 0;
let misses = 0;
let maxMisses = 60;

let gameOver = false;
let gameStarted = false;
let fallSpeed = 3000;

let lastGood = "";
let lastBad = "";

/* 🌟 START EMOJIS */
function createStartEmojis() {
    let emojis = ["🎮","🎈","🧸","🎉","🌈","⭐","🎁","🍭"];

    let positions = [
        [5,5],[80,5],[5,80],[80,80],
        [10,40],[85,40]
    ];

    positions.forEach(pos => {
        let el = document.createElement("div");
        el.className = "big-emoji";
        el.innerText = emojis[Math.floor(Math.random()*emojis.length)];
        el.style.left = pos[0]+"vw";
        el.style.top = pos[1]+"vh";
        document.getElementById("startScreen").appendChild(el);
    });
}

/* START GAME */
function startGame() {
    score = 0;
    misses = 0;
    gameStarted = true;
    gameOver = false;

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";
}

/* LETTER */
function newChar() {
    if (!gameStarted || gameOver) return;

    let box = document.createElement("div");
    box.className = "letter";

    let char = chars[Math.floor(Math.random()*chars.length)];
    box.innerText = char;
    box.dataset.char = char;

    box.style.left = Math.random()*90 + "vw";
    box.style.setProperty("--speed", fallSpeed+"ms");

    document.getElementById("gameScreen").appendChild(box);

    setTimeout(()=>box.classList.add("fall"),50);

    setTimeout(() => {
    if (!box.classList.contains("correct")) {

        // stop falling at ground
        box.style.animation = "none";
        box.style.top = "calc(100vh - 150px)";

        // 💥 break effect
        box.classList.add("break");

        showBigEffect("wrong");

        // ⏳ stay for a moment, then remove
        setTimeout(() => {
            box.remove();
        }, 800);

        misses++;
        updateScore();

        if (misses >= maxMisses) endGame();
    }
}, fallSpeed);
}

/* ONLY 2 LETTERS */
setInterval(()=>{
    if (!gameStarted || gameOver) return;

    if (document.querySelectorAll(".letter").length < 2) {
        newChar();
    }
},1200);

/* KEY */
document.addEventListener("keydown", e => {
    if (!gameStarted || gameOver) return;

    let key = e.key.toUpperCase();
    let letters = document.querySelectorAll(".letter");

    let found = false;

    letters.forEach(box => {
        if (box.dataset.char === key && !box.classList.contains("correct")) {
            found = true;

            box.classList.add("correct"); // ✅ COLOR CHANGE

            score++;
            showBigEffect("star");
            updateScore();

            // remove after short delay so user can SEE color
            setTimeout(() => box.remove(), 300);
        }
    });

    // ❌ if wrong key pressed
    if (!found) {
        misses++;
        showBigEffect("wrong");
        updateScore();

        if (misses >= maxMisses) endGame();
    }
});

/* EFFECT */
function showBigEffect(type) {
    let el = document.createElement("div");

    let good = ["⭐","🌟","✨","🎉","🎊","🎈","🧸","🍭","🍬","🍫",
        "🌈","🎁","🎀","🥳","😄","😁","🤩","😎","👏","🔥"];
    let bad = ["❌","💥","😢","😭","😵","🤯","😫","😣","😞","😡",
        "⚡","💢","🙈","😖","😩","😤","😕","👎","🥲","😬"
];

    el.innerText = type==="star"
        ? good[Math.floor(Math.random()*good.length)]
        : bad[Math.floor(Math.random()*bad.length)];

    el.className = "bigEffect";

    el.style.left = Math.random()*80 + "vw";
    el.style.top = Math.random()*70 + "vh";

    document.body.appendChild(el);

    setTimeout(()=>el.remove(),900);
}

/* SCORE */
function updateScore() {
    document.getElementById("score").innerText =
        `Score: ${score} ⭐ | Misses: ${misses} ❌`;
}

/* STOP */
function stopGame() {
    gameOver = true;
    endGame();
}


/* END */
function endGame() {
    gameOver = true;

    document.getElementById("gameScreen").style.display = "none";
    document.getElementById("endScreen").style.display = "flex";

    document.getElementById("finalScore").innerText =
        "⭐ Score: " + score + " ⭐";

    document.getElementById("highScore").innerText =
        " ❌ Missed: " + misses + " ❌";
}
function createEndEmojis() {
    let emojis = ["🎮","🎈","🧸","🎉","🌈","⭐","🎁","🍭"];

    let positions = [
        [5,5],[80,5],[5,80],[80,80],
        [10,40],[85,40]
    ];

    positions.forEach(pos => {
        let el = document.createElement("div");
        el.className = "big-emoji";

        el.innerText = emojis[Math.floor(Math.random()*emojis.length)];
        el.style.left = pos[0]+"%";
        el.style.top = pos[1]+"%";

        document.getElementById("endScreen").appendChild(el);
    });
}
/* RESTART */
function restartGame() {
    location.reload();
}
function openAbout(){
    document.getElementById("aboutScreen").style.display = "flex";
}

function closeAbout(){
    document.getElementById("aboutScreen").style.display = "none";
}

window.onload = createStartEmojis;