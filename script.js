const dictionary = {
    es: {
        animales: ["PERRO", "ELEFANTE", "JIRAFA", "BALLENA", "TIGRE"],
        tecnologia: ["SOFTWARE", "INTERNET", "TECLADO", "CELULAR", "ROBOT"],
        paises: ["MEXICO", "ARGENTINA", "ESPAÑA", "JAPON", "ITALIA"]
    },
    en: {
        animales: ["DOG", "ELEPHANT", "GIRAFFE", "WHALE", "TIGER"],
        tecnologia: ["SOFTWARE", "INTERNET", "KEYBOARD", "MOBILE", "ROBOT"],
        paises: ["MEXICO", "USA", "SPAIN", "JAPAN", "ITALY"]
    },
    it: {
        animales: ["CANE", "ELEFANTE", "GIRAFA", "BALENA", "TIGRE"],
        tecnologia: ["TECNOLOGIA", "INTERNET", "TASTIERA", "CELLULARE", "ROBOT"],
        paises: ["MESSICO", "ARGENTINA", "SPAGNA", "GIAPPONE", "ITALIA"]
    }
};

let selectedWord = "";
let guessedLetters = [];
let mistakes = 0;
let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let currentLang = "es";
let currentDiff = "medio";

const music = document.getElementById("bg-music");

// --- Lógica de Selección de Pantalla ---
document.querySelectorAll("#lang-options .opt-btn").forEach(btn => {
    btn.onclick = () => {
        document.querySelector("#lang-options .active").classList.remove("active");
        btn.classList.add("active");
        currentLang = btn.dataset.lang;
    };
});

document.querySelectorAll("#diff-options .opt-btn").forEach(btn => {
    btn.onclick = () => {
        document.querySelector("#diff-options .active").classList.remove("active");
        btn.classList.add("active");
        currentDiff = btn.dataset.diff;
    };
});

document.getElementById("start-game-btn").onclick = () => {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    music.play(); // Inicia la música
    initGame();
};

document.getElementById("back-to-menu").onclick = () => {
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
};

// --- Lógica del Juego ---
function initGame() {
    const cats = Object.keys(dictionary[currentLang]);
    const cat = cats[Math.floor(Math.random() * cats.length)];
    
    // Filtrado por dificultad (Fácil: < 5 letras, Medio: 5-7, Difícil: > 7)
    let words = dictionary[currentLang][cat];
    if(currentDiff === "facil") words = words.filter(w => w.length <= 5);
    if(currentDiff === "dificil") words = words.filter(w => w.length > 7);

    selectedWord = words[Math.floor(Math.random() * words.length)] || dictionary[currentLang][cat][0];
    
    guessedLetters = [];
    mistakes = 0;
    
    document.getElementById("category-display").querySelector("span").innerText = cat.toUpperCase();
    document.getElementById("mistakes-count").innerText = mistakes;
    document.getElementById("current-score").innerText = score;
    document.getElementById("high-score").innerText = highScore;
    document.getElementById("message").innerText = "";
    document.getElementById("word-display").innerHTML = "";
    document.getElementById("keyboard").innerHTML = "";
    document.querySelectorAll(".body-part").forEach(p => p.style.display = "none");

    createKeyboard();
    updateDisplay();
}

function createKeyboard() {
    const letters = currentLang === "es" ? "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    letters.split("").forEach(l => {
        const b = document.createElement("button");
        b.innerText = l;
        b.className = "letter";
        b.onclick = () => {
            b.disabled = true;
            if(selectedWord.includes(l)) {
                guessedLetters.push(l);
                b.style.background = "var(--secondary)";
            } else {
                mistakes++;
                document.querySelectorAll(".body-part")[mistakes-1].style.display = "block";
                b.style.background = "var(--primary)";
            }
            updateDisplay();
            checkStatus();
        };
        document.getElementById("keyboard").appendChild(b);
    });
}

function updateDisplay() {
    document.getElementById("word-display").innerText = selectedWord.split("").map(l => guessedLetters.includes(l) ? l : "_").join(" ");
}

function checkStatus() {
    const win = !document.getElementById("word-display").innerText.includes("_");
    if(win) {
        score += 100;
        document.getElementById("message").innerText = "¡EXCELENTE! 🎉";
        if(score > highScore) { highScore = score; localStorage.setItem("highScore", highScore); }
        finishRound();
    } else if(mistakes >= 6) {
        score = 0;
        document.getElementById("message").innerText = "GAME OVER. ERA: " + selectedWord;
        finishRound();
    }
}

function finishRound() {
    document.querySelectorAll(".letter").forEach(b => b.disabled = true);
}

document.getElementById("reset-btn").onclick = initGame;