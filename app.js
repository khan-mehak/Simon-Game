let gameseq = []
let userseq = []

let started = false
let level = 0

let btns = ["green", "pink", "gray", "aquamarine"]

let h2 = document.querySelector("h2")

// Highest score tracking
let highscore = localStorage.getItem("highestScore") || 0;
let scoreDisplay = document.createElement("h3");
document.body.appendChild(scoreDisplay);
scoreDisplay.innerText = `Highest Score: ${highscore}`;
scoreDisplay.classList.add("score");

document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 259);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(() => btn.classList.remove("userFlash"), 259);
}

function levelUp() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    // Corrected random button selection
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);

    gameseq.push(randColor);
    console.log(gameseq);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over! Your score was <b>${level}</b>. Press any key to restart.`;
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length - 1);
}

function reset() {
    if (level > highscore) {
        highscore = level;
        localStorage.setItem("highestScore", highscore);
        scoreDisplay.innerText = `Highest Score: ${highscore}`;
    }

    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}

let allbtn = document.querySelectorAll(".box");
for (let btn of allbtn) {
    btn.addEventListener("click", btnPress);
}
