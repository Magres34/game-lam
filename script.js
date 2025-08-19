const dino = document.getElementById("dino");
const scoreText = document.querySelector("#score-text span");
const questionOverlay = document.getElementById("question-overlay");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const answerInput = document.getElementById("answer-input");
const submitBtn = document.getElementById("submit-btn");
const finalScreen = document.getElementById("final-screen");
const finalScoreText = document.getElementById("final-score-text");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restart-btn");

let score = 0;
let questionIndex = 0;

// 📌 Preguntas de LAM
const questions = [
    {
        text: "¿Qué significa LAM en el contexto de IA?",
        options: ["Large Action Model", "Lenguaje Algebraico Matemático", "Learning AI Model"],
        answer: "Large Action Model"
    },
    {
        text: "¿Cuál es el objetivo de un LAM?",
        options: ["Resolver ecuaciones matemáticas", "Coordinar acciones complejas usando IA", "Almacenar datos en una base de datos"],
        answer: "Coordinar acciones complejas usando IA"
    },
    {
        text: "¿Qué diferencia a un LAM de un LLM (Large Language Model)?",
        options: [
            "El LAM genera imágenes, el LLM solo texto",
            "El LAM coordina acciones, el LLM procesa lenguaje",
            "El LAM funciona sin datos de entrenamiento"
        ],
        answer: "El LAM coordina acciones, el LLM procesa lenguaje"
    },
    {
        text: "Un ejemplo de uso de LAM sería:",
        options: [
            "Resolver una integral matemática",
            "Controlar un robot que cocina siguiendo instrucciones",
            "Generar poemas con rima"
        ],
        answer: "Controlar un robot que cocina siguiendo instrucciones"
    },
    {
        text: "¿Quién desarrolló la idea de los LAMs?",
        options: ["OpenAI", "Meta AI", "Google DeepMind"],
        answer: "OpenAI"
    },
    {
        text: "¿Verdadero o falso? Un LAM puede ejecutar múltiples pasos de acción en el mundo real.",
        options: ["Verdadero", "Falso"],
        answer: "Verdadero"
    },
    {
        text: "Si un LAM controla un dron de entrega, ¿qué tarea realiza?",
        options: [],
        answer: "Planear y ejecutar la entrega"
    }
];


// Mostrar una pregunta
function showQuestion() {
    questionOverlay.style.display = "flex";
    let q = questions[questionIndex];
    questionText.textContent = q.text;
    optionsContainer.innerHTML = "";
    answerInput.value = "";

    if (q.options.length > 0) {
        answerInput.style.display = "none";
        q.options.forEach(opt => {
            let btn = document.createElement("button");
            btn.textContent = opt;
            btn.onclick = () => checkAnswer(opt);
            optionsContainer.appendChild(btn);
        });
    } else {
        answerInput.style.display = "block";
        submitBtn.style.display = "block";
    }
}

// Verificar respuesta
function checkAnswer(answer) {
    let q = questions[questionIndex];
    if (answer.toString().trim().toLowerCase() === q.answer.toString().trim().toLowerCase()) {
        score++;
        scoreText.textContent = score;
    }

    questionOverlay.style.display = "none";
    questionIndex++;

    if (questionIndex < questions.length) {
        setTimeout(showQuestion, 1000);
    } else {
        endGame();
    }
}

submitBtn.addEventListener("click", () => {
    checkAnswer(answerInput.value);
});

// Finalizar juego
function endGame() {
    finalScreen.style.display = "flex";
    finalScoreText.textContent = score;

    if (score === questions.length) {
        message.textContent = "¡Excelente, dominas el LAM!";
    } else if (score > questions.length / 2) {
        message.textContent = "¡Muy bien, sigue practicando!";
    } else {
        message.textContent = "Necesitas repasar un poco más.";
    }
}

// Reiniciar
restartBtn.addEventListener("click", () => {
    score = 0;
    questionIndex = 0;
    scoreText.textContent = score;
    finalScreen.style.display = "none";
    showQuestion();
});

// 🔥 Iniciar juego
showQuestion();
