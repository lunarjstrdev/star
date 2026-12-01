document.querySelectorAll(".petals").forEach((flower) => {
    for (let i = 0; i < 8; i++) {
        const petal = document.createElement("div");

        petal.classList.add("petal");
        petal.style.transform = `rotate(${i * 45}deg)`;

        flower.appendChild(petal);
    }
});

const starsContainer = document.getElementById("stars");

if (starsContainer) {
    for (let i = 0; i < 75; i++) {
        const star = document.createElement("div");

        star.classList.add("star");
        star.innerHTML = Math.random() > 0.5 ? "✦" : "✧";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.fontSize = (Math.random() * 12 + 6) + "px";

        star.style.setProperty(
            "--duration",
            (Math.random() * 3 + 2) + "s"
        );

        star.style.animationDelay = Math.random() * 4 + "s";

        starsContainer.appendChild(star);
    }
}

const introScreen = document.getElementById("introScreen");
const startButton = document.getElementById("startButton");
const mainContainer = document.querySelector(".container");
const introStars = document.getElementById("introStars");

if (introStars) {
    for (let i = 0; i < 65; i++) {
        const star = document.createElement("div");

        star.className = "intro-star";
        star.innerHTML = Math.random() > 0.5 ? "✦" : "✧";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.fontSize = (Math.random() * 15 + 6) + "px";
        star.style.animationDelay = Math.random() * 3 + "s";

        introStars.appendChild(star);
    }
}

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

async function playMusic() {
    if (!music || !musicButton) return false;

    try {
        await music.play();

        musicButton.innerHTML = "♫ Music: ON";

        return true;

    } catch (error) {
        musicButton.innerHTML = "♫ Music: OFF";

        console.log("Music could not play. Check music.mp3.");

        return false;
    }
}

if (startButton) {
    startButton.addEventListener("click", async () => {

        if (startButton.disabled) return;

        startButton.disabled = true;
        startButton.innerHTML = "Blooming your little garden... 🌷";

        createSparkles(45);

        await playMusic();

        setTimeout(() => {

            if (introScreen) {
                introScreen.classList.add("hide");
            }

            if (mainContainer) {
                mainContainer.classList.add("reveal");
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1800);
    });
}

if (musicButton && music) {
    musicButton.addEventListener("click", async () => {

        if (music.paused) {
            await playMusic();

        } else {
            music.pause();
            musicButton.innerHTML = "♫ Music: OFF";
        }
    });
}

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

if (surpriseBtn && surpriseMessage) {
    surpriseBtn.addEventListener("click", () => {

        surpriseMessage.classList.toggle("show");

        if (surpriseMessage.classList.contains("show")) {

            surpriseBtn.innerHTML = "Close surprise ♡";

            createSparkles(35);

            setTimeout(() => {
                surpriseMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 200);

        } else {
            surpriseBtn.innerHTML = "Open a little surprise ♡";
        }
    });
}

function createSparkles(amount) {
    const symbols = ["✦", "✧", "♡", "✨", "⋆"];

    for (let i = 0; i < amount; i++) {
        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle");

        sparkle.innerHTML = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        sparkle.style.fontSize = (Math.random() * 18 + 10) + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1100);
    }
}

const petalSymbols = ["🌸", "🌷", "✿", "❀"];

function createFallingPetal() {
    const petal = document.createElement("div");

    petal.classList.add("floating-petal");

    petal.innerHTML = petalSymbols[
        Math.floor(Math.random() * petalSymbols.length)
    ];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (Math.random() * 12 + 12) + "px";

    const duration = Math.random() * 6 + 7;

    petal.style.animationDuration = duration + "s";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 180 - 90) + "px"
    );

    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), duration * 1000);
}

setInterval(createFallingPetal, 1200);

document.addEventListener("click", (event) => {

    if (event.target.closest("button")) return;

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");
    sparkle.innerHTML = "✧";
    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";
    sparkle.style.fontSize = "25px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1000);
});


// FLOWER CLICK EFFECT
document.querySelectorAll(".flower").forEach((flower) => {

    flower.style.cursor = "pointer";

    flower.addEventListener("click", (event) => {
        event.stopPropagation();

        createSparkles(15);
    });
});


// STARLA YES OR NO
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const choiceResponse = document.getElementById("choiceResponse");

const noMessages = [
    "ay wow, sure ka ba diyan? 😭",
    "isa pa HAHAHAHAHAHA",
    "the audacity naman ng NO 😔",
    "wrong answer, try again puh.",
    "hindi tinatanggap ang NO dito",
    "okay, noted. pero NO pa rin? 😭",
    "wag na wag na",
    "wag na talaga",
    "zipzipzipzipzip"
];

let noCount = 0;

if (yesButton && noButton && choiceResponse && startButton) {

    startButton.disabled = true;

    noButton.addEventListener("click", () => {

        if (noButton.disabled) return;

        noCount++;

        const messageIndex = (noCount - 1) % noMessages.length;

        choiceResponse.textContent = noMessages[messageIndex];

        const moveX = Math.random() * 50 - 25;
        const moveY = Math.random() * 24 - 12;

        noButton.style.transform =
            `translate(${moveX}px, ${moveY}px)`;

        createSparkles(8);
    });


    yesButton.addEventListener("click", () => {

        if (yesButton.disabled) return;

        choiceResponse.textContent =
            "HAHAHA good choice. wala ka namang choice 😝💗";

        yesButton.textContent = "YAYYY ♡";

        createSparkles(35);

        yesButton.disabled = true;
        noButton.disabled = true;

        noButton.style.opacity = ".5";
        noButton.style.cursor = "not-allowed";

        // UNLOCK THE INTRO BUTTON
        startButton.disabled = false;
        startButton.classList.add("unlocked");
    });
}


// CONSOLE MESSAGES
console.log("🌸 Welcome to Lunarstr!");
console.log("Good luck on your exam!");
console.log("Believe in yourself. You've got this! ♡");