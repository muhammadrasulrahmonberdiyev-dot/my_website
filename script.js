// ===== Quiz Data =====
const quizData = [
    {
        question: "Sun'iy intellekt (AI) nima?",
        options: {
            A: "Kompyuterlar tomonidan bajariladigan inson aqli faolligi",
            B: "Faqat robotlar uchun mo'ljalangan dastur",
            C: "Inson miyasining toʻliq nusxasi",
            D: "Faqat oʻyinlar uchun ishlatiladigan texnologiya"
        },
        correctAnswer: "A",
        helpText: "Sun'iy intellekt (AI) atamasini birinchi marta 1956-yilda Dartmut konferentsiyasida ishlatilgan. U inson aqlini modellashtirishga harakat qiluvchi texnologiyalarning majmuini anglatadi. AI turlari: Cheklangan (Narrow AI) va Umumiy (General AI). Cheklangan AI hozirda eng koʻp qoʻllaniladi va faqat biror bir vazifani bajaradi. Umumiy AI esa inson kabi har qanday vazifani bajara oladi (hali ishlab chiqilmagan). Shuning uchun, savolga javob izlayotgan boʻlsangiz, AI ning asosiy maqsadi nima ekanligini oʻylang.",
        media: {
            type: "image",
            src: "https://images.unsplash.com/photo-1611606063065-ee7946f0887d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        }
    },
    {
        question: "Qaysi AI turi hozirda eng koʻp qoʻllaniladi?",
        options: {
            A: "Umumiy AI (General AI)",
            B: "Cheklangan AI (Narrow AI)",
            C: "Super AI",
            D: "Inson kabi AI"
        },
        correctAnswer: "B",
        helpText: "Cheklangan AI (Narrow AI) hozirda eng koʻp qoʻllaniladigan AI turidir. U faqat biror bir vazifani bajarish uchun moʻljallangan. Masalan, Siri, Alexa, va Google Assistant kabi virtual yordamchilar Cheklangan AI ga misol boʻla oladi. Umumiy AI esa hali ishlab chiqilmagan va inson kabi har qanday vazifani bajara oladi. Shuning uchun, hozirda eng koʻp qoʻllaniladigan AI turini oʻylang.",
        media: {
            type: "image",
            src: "https://images.unsplash.com/photo-1677442137046-551817139d17?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        }
    },
    {
        question: "AI ning asosiy maqsadi nima?",
        options: {
            A: "Inson aqlini modellashtirish",
            B: "Kompyuterlarni tezlashtirish",
            C: "Faqat oʻyinlar yaratish",
            D: "Robotlarni boshqarish"
        },
        correctAnswer: "A",
        helpText: "Sun'iy intellektning asosiy maqsadi inson aqlini modellashtirish va kompyuterlarni inson kabi aqlli qilishdir. Bu texnologiya turli sohalarda, jumladan tibbiyot, moliya, transport va boshqalarda qoʻllaniladi. AI inson aqlini taklif qilishga harakat qiladi, lekin u hali toʻliq inson aqlini takrorlay olmaydi. Shuning uchun, AI ning asosiy maqsadi nima ekanligini oʻylang.",
        media: {
            type: "video",
            src: "https://www.w3schools.com/html/mov_bbb.mp4"
        }
    },
    {
        question: "Machine Learning (ML) nima?",
        options: {
            A: "Kompyuterlar uchun maxsus til",
            B: "AI ning bir turi, unda kompyuterlar maʼlumotlardan oʻrganadi",
            C: "Faqat robotlar uchun ishlatiladigan dastur",
            D: "Inson miyasining toʻliq nusxasi"
        },
        correctAnswer: "B",
        helpText: "Machine Learning (ML) — bu Sun'iy Intelektning bir turi boʻlib, unda kompyuterlar maʼlumotlardan oʻrganadi va tajriba orttiradi. ML algoritmlari maʼlumotlarni tahlil qiladi va ulardan oʻrganadi, shunda u yangi maʼlumotlarni bashorat qilishi yoki tasniflashi mumkin. ML ning asosiy afzalligi shundaki, u avtomatik ravishda oʻrganadi va moslashadi. Shuning uchun, ML ning asosiy xususiyati nima ekanligini oʻylang.",
        media: {
            type: "image",
            src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        }
    },
    {
        question: "Deep Learning (DL) nima?",
        options: {
            A: "AI ning eng sodda turi",
            B: "Machine Learningning bir turi, unda sun'iy neyron tarmoqlaridan foydalaniladi",
            C: "Faqat robotlar uchun ishlatiladigan texnologiya",
            D: "Inson miyasining toʻliq nusxasi"
        },
        correctAnswer: "B",
        helpText: "Deep Learning (DL) - bu Machine Learningning bir turi boʻlib, unda sun'iy neyron tarmoqlaridan foydalaniladi. DL tarmoqlari koʻp qatlamli boʻlib, ular maʼlumotlarni chuqur tahlil qiladi. DL ning asosiy afzalligi shundaki, u katta miqdordagi maʼlumotlarni oʻz ichiga olishi va ularni avtomatik ravishda tahlil qilishi mumkin. Shuning uchun, DL ning asosiy xususiyati nima ekanligini oʻylang.",
        media: {
            type: "image",
            src: "https://images.unsplash.com/photo-1677442137046-551817139d17?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        }
    },
    {
        question: "Qaysi texnologiya avtomobil haydovchisi yordamchilari uchun ishlatiladi?",
        options: {
            A: "Computer Vision",
            B: "Natural Language Processing (NLP)",
            C: "Reinforcement Learning",
            D: "Blockchain"
        },
        correctAnswer: "A",
        helpText: "Computer Vision (Kompyuter koʻrish) — bu kompyuterlar uchun koʻrish qobiliyatini taʼminlovchi texnologiyadir. U avtomobil haydovchisi yordamchilari (masalan, Tesla Autopilot) uchun ishlatiladi, chunki u yoʻl belgilarini, piyodalarni va boshqa avtomobillarni tanib olishi mumkin. Shuning uchun, avtomobil haydovchisi yordamchilari uchun ishlatiladigan texnologiyani oʻylang.",
        media: {
            type: "image",
            src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        }
    }
    // Qolgan 44 ta savolni shu yerga qoʻshing
];

// ===== DOM Elements =====
const questionNumberElement = document.getElementById("question-number");
const questionTextElement = document.getElementById("question-text");
const optionsContainer = document.querySelector(".options");
const helpButton = document.getElementById("help-button");
const helpModal = document.getElementById("help-modal");
const helpTextElement = document.getElementById("help-text");
const closeHelpModal = document.querySelector("#help-modal .close");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");
const submitButton = document.getElementById("submit-button");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const userScoreElement = document.getElementById("user-score");
const userRatingElement = document.getElementById("user-rating");
const userNameElement = document.getElementById("user-name");
const resultsModal = document.getElementById("results-modal");
const resultsContent = document.getElementById("results-content");
const finalScoreElement = document.getElementById("final-score");
const correctAnswersElement = document.getElementById("correct-answers");
const finalRatingElement = document.getElementById("final-rating");
const restartButton = document.getElementById("restart-button");
const closeResultsModal = document.querySelector("#results-modal .close");
const timerElement = document.getElementById("timer");
const timeLeftElement = document.getElementById("time-left");
const darkModeToggle = document.getElementById("dark-mode-toggle");
const leaderboardToggle = document.getElementById("leaderboard-toggle");
const leaderboardModal = document.getElementById("leaderboard-modal");
const leaderboardBody = document.getElementById("leaderboard-body");
const closeLeaderboardModal = document.querySelector("#leaderboard-modal .close");
const closeLeaderboardButton = document.getElementById("close-leaderboard");
const userNameModal = document.getElementById("user-name-modal");
const userNameInput = document.getElementById("user-name-input");
const saveUserNameButton = document.getElementById("save-user-name");
const closeUserNameModal = document.querySelector("#user-name-modal .close");
const questionMediaVideo = document.getElementById("question-media-video");
const questionMediaImage = document.getElementById("question-media-image");

// ===== State =====
let currentQuestionIndex = 0;
let score = 0;
let usedHelp = false;
let userAnswers = Array(quizData.length).fill(null);
let timeLeft = 60;
let timerInterval;
let darkMode = localStorage.getItem("darkMode") === "true";
let userName = localStorage.getItem("userName") || "";
let leaderboardData = JSON.parse(localStorage.getItem("leaderboardData")) || [];

// ===== Initialize =====
function init() {
    loadDarkMode();
    checkUserName();
    loadQuiz();
    updateProgress();
    startTimer();
    updateScoreDisplay();
    loadUserRating();
    setupEventListeners();
}

// ===== Check User Name =====
function checkUserName() {
    if (!userName) {
        userNameModal.style.display = "block";
    } else {
        userNameElement.textContent = userName;
    }
}

// ===== Save User Name =====
function saveUserName() {
    userName = userNameInput.value.trim();
    if (userName) {
        localStorage.setItem("userName", userName);
        userNameElement.textContent = userName;
        userNameModal.style.display = "none";
        userNameInput.value = "";
    } else {
        alert("Iltimos, ismingizni kiriting!");
    }
}

// ===== Load Dark Mode =====
function loadDarkMode() {
    if (darkMode) {
        document.documentElement.setAttribute("data-theme", "dark");
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.documentElement.removeAttribute("data-theme");
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// ===== Toggle Dark Mode =====
function toggleDarkMode() {
    darkMode = !darkMode;
    localStorage.setItem("darkMode", darkMode);
    loadDarkMode();
}

// ===== Load User Rating =====
function loadUserRating() {
    const savedRating = localStorage.getItem("userRating");
    if (savedRating) {
        userRatingElement.innerHTML = savedRating;
    }
}

// ===== Calculate Rating =====
function calculateRating(correctAnswers, totalQuestions) {
    const percentage = (correctAnswers / totalQuestions) * 100;
    let rating = "";

    if (percentage === 100) {
        rating = "★★★★★";
    } else if (percentage >= 80) {
        rating = "★★★★☆";
    } else if (percentage >= 60) {
        rating = "★★★☆☆";
    } else if (percentage >= 40) {
        rating = "★★☆☆☆";
    } else if (percentage >= 20) {
        rating = "★☆☆☆☆";
    } else {
        rating = "☆☆☆☆☆";
    }

    return rating;
}

// ===== Load Quiz =====
function loadQuiz() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionNumberElement.textContent = `Savol ${currentQuestionIndex + 1}`;
    questionTextElement.textContent = currentQuestion.question;

    // Load options
    optionsContainer.innerHTML = "";
    for (const [key, value] of Object.entries(currentQuestion.options)) {
        const optionButton = document.createElement("button");
        optionButton.className = "option";
        optionButton.dataset.option = key;
        optionButton.innerHTML = `
            <span class="option-letter">${key})</span>
            <span class="option-text">${value}</span>
        `;
        optionButton.addEventListener("click", () => selectOption(key));
        optionsContainer.appendChild(optionButton);
    }

    // Load media
    questionMediaVideo.style.display = "none";
    questionMediaImage.style.display = "none";
    if (currentQuestion.media) {
        if (currentQuestion.media.type === "video") {
            questionMediaVideo.src = currentQuestion.media.src;
            questionMediaVideo.style.display = "block";
        } else if (currentQuestion.media.type === "image") {
            questionMediaImage.src = currentQuestion.media.src;
            questionMediaImage.style.display = "block";
        }
    }

    // Reset selected option
    const options = document.querySelectorAll(".option");
    options.forEach(option => {
        option.classList.remove("selected", "correct", "incorrect");
        option.disabled = false;
    });

    // Load user's previous answer
    if (userAnswers[currentQuestionIndex] !== null) {
        const selectedOption = document.querySelector(`.option[data-option="${userAnswers[currentQuestionIndex]}"]`);
        if (selectedOption) {
            selectedOption.classList.add("selected");
        }
    }

    // Update navigation buttons
    prevButton.disabled = currentQuestionIndex === 0;
    nextButton.disabled = currentQuestionIndex === quizData.length - 1;
    submitButton.style.display = currentQuestionIndex === quizData.length - 1 ? "inline-flex" : "none";
}

// ===== Select Option =====
function selectOption(selectedOption) {
    const currentQuestion = quizData[currentQuestionIndex];
    const optionButtons = document.querySelectorAll(".option");

    // Disable all options
    optionButtons.forEach(button => {
        button.disabled = true;
    });

    // Mark selected option
    const selectedButton = document.querySelector(`.option[data-option="${selectedOption}"]`);
    selectedButton.classList.add("selected");

    // Check if answer is correct
    if (selectedOption === currentQuestion.correctAnswer) {
        selectedButton.classList.add("correct");
        if (!usedHelp) {
            score += 3;
        } else {
            score += 1;
        }
    } else {
        selectedButton.classList.add("incorrect");
        const correctButton = document.querySelector(`.option[data-option="${currentQuestion.correctAnswer}"]`);
        if (correctButton) {
            correctButton.classList.add("correct");
        }
    }

    // Save user's answer
    userAnswers[currentQuestionIndex] = selectedOption;
    usedHelp = false;
    updateScoreDisplay();
}

// ===== Show Help =====
function showHelp() {
    const currentQuestion = quizData[currentQuestionIndex];
    helpTextElement.textContent = currentQuestion.helpText;
    helpModal.style.display = "block";
    usedHelp = true;
}

// ===== Close Help Modal =====
function closeHelp() {
    helpModal.style.display = "none";
}

// ===== Next Question =====
function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuiz();
        resetTimer();
    }
}

// ===== Previous Question =====
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuiz();
        resetTimer();
    }
}

// ===== Submit Quiz =====
function submitQuiz() {
    clearInterval(timerInterval);
    showResults();
}

// ===== Show Results =====
function showResults() {
    const correctAnswers = userAnswers.filter((answer, index) => answer === quizData[index].correctAnswer).length;
    const percentage = (correctAnswers / quizData.length) * 100;
    const rating = calculateRating(correctAnswers, quizData.length);

    finalScoreElement.textContent = score;
    correctAnswersElement.textContent = `${correctAnswers} / ${quizData.length}`;
    finalRatingElement.textContent = rating;

    // Save results to localStorage
    const results = {
        userName: userName,
        score: score,
        correctAnswers: correctAnswers,
        totalQuestions: quizData.length,
        rating: rating,
        date: new Date().toISOString()
    };

    // Update leaderboard
    leaderboardData.push(results);
    leaderboardData.sort((a, b) => b.score - a.score);
    if (leaderboardData.length > 10) {
        leaderboardData = leaderboardData.slice(0, 10);
    }
    localStorage.setItem("leaderboardData", JSON.stringify(leaderboardData));
    localStorage.setItem("userRating", rating);

    resultsModal.style.display = "block";
}

// ===== Load Leaderboard =====
function loadLeaderboard() {
    leaderboardBody.innerHTML = "";
    leaderboardData.forEach((entry, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${entry.userName}</td>
            <td>${entry.score}</td>
            <td>${entry.correctAnswers} / ${entry.totalQuestions}</td>
            <td>${entry.rating}</td>
            <td>${new Date(entry.date).toLocaleDateString()}</td>
        `;
        leaderboardBody.appendChild(row);
    });
}

// ===== Show Leaderboard =====
function showLeaderboard() {
    loadLeaderboard();
    leaderboardModal.style.display = "block";
}

// ===== Close Leaderboard =====
function closeLeaderboard() {
    leaderboardModal.style.display = "none";
}

// ===== Restart Quiz =====
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    usedHelp = false;
    userAnswers = Array(quizData.length).fill(null);
    updateScoreDisplay();
    loadQuiz();
    updateProgress();
    resetTimer();
    resultsModal.style.display = "none";
}

// ===== Update Progress =====
function updateProgress() {
    const progressPercentage = ((currentQuestionIndex) / quizData.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    progressText.textContent = `${currentQuestionIndex} / ${quizData.length}`;
}

// ===== Update Score Display =====
function updateScoreDisplay() {
    userScoreElement.innerHTML = `Ball: <strong>${score}</strong>`;
}

// ===== Timer Functions =====
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 60;
    timeLeftElement.textContent = timeLeft;
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftElement.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectOption(null); // Auto-select nothing (time's up)
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    startTimer();
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
    // Quiz events
    helpButton.addEventListener("click", showHelp);
    closeHelpModal.addEventListener("click", closeHelp);
    prevButton.addEventListener("click", prevQuestion);
    nextButton.addEventListener("click", nextQuestion);
    submitButton.addEventListener("click", submitQuiz);
    restartButton.addEventListener("click", restartQuiz);
    closeResultsModal.addEventListener("click", () => {
        resultsModal.style.display = "none";
    });

    // Leaderboard events
    leaderboardToggle.addEventListener("click", showLeaderboard);
    closeLeaderboardModal.addEventListener("click", closeLeaderboard);
    closeLeaderboardButton.addEventListener("click", closeLeaderboard);

    // User name events
    saveUserNameButton.addEventListener("click", saveUserName);
    closeUserNameModal.addEventListener("click", () => {
        userNameModal.style.display = "none";
    });

    // Dark mode
    darkModeToggle.addEventListener("click", toggleDarkMode);

    // Close modals when clicking outside
    window.addEventListener("click", (event) => {
        if (event.target === helpModal) {
            closeHelp();
        }
        if (event.target === resultsModal) {
            resultsModal.style.display = "none";
        }
        if (event.target === leaderboardModal) {
            closeLeaderboard();
        }
        if (event.target === userNameModal) {
            userNameModal.style.display = "none";
        }
    });

    // Enter key for user name input
    userNameInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            saveUserName();
        }
    });
}

// ===== Initialize Quiz =====
init();