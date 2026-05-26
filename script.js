let seeds = 0;
let currentTheme = 'light';
let currentQuestion = 0;
let score = 0;

const questions = [
    {
        question: "O que é um biodigestor?",
        options: ["Uma máquina de fazer sorvete", "Um equipamento que transforma resíduos em biogás e biofertilizante", "Um tipo de trator"],
        correct: 1
    },
    {
        question: "Qual gás principal o biodigestor produz?",
        options: ["Oxigênio", "Metano", "Nitrogênio"],
        correct: 1
    },
    {
        question: "O que o biofertilizante ajuda a fazer?",
        options: ["Melhorar o solo", "Fazer chuva", "Voar"],
        correct: 0
    },
    {
        question: "O que significa agricultura sustentável?",
        options: ["Plantar sem parar", "Cuidar da natureza enquanto produzimos comida", "Só usar máquinas grandes"],
        correct: 1
    }
];

function updateSeedCounter() {
    document.getElementById('seedCount').textContent = seeds;
}

function collectSeed() {
    seeds += 5;
    updateSeedCounter();
    
    const counter = document.getElementById('seedCounter');
    counter.style.transform = 'scale(1.3)';
    setTimeout(() => counter.style.transform = 'scale(1)', 300);
}

function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeBtn');
    
    if (currentTheme === 'light') {
        body.style.backgroundColor = '#1a2a1a';
        body.style.color = '#e0f0e0';
        btn.textContent = '🌙';
        currentTheme = 'dark';
    } else {
        body.style.backgroundColor = '';
        body.style.color = '';
        btn.textContent = '🌞';
        currentTheme = 'light';
    }
}

function navigateTo(section) {
    document.querySelectorAll('section').forEach(sec => {
        sec.style.display = 'none';
    });
    const target = document.getElementById(section);
    if (target) target.style.display = 'block';
}

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('questionText').textContent = q.question;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.style.cssText = `
            padding: 15px; 
            margin: 8px 0; 
            border-radius: 15px; 
            border: 3px solid #27AE60; 
            background: white; 
            cursor: pointer;
            font-size: 1.1rem;
            width: 100%;
            text-align: left;
        `;
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });
    
    document.getElementById('progressBar').style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('feedback').innerHTML = '';
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const feedback = document.getElementById('feedback');
    const buttons = document.querySelectorAll('#options button');
    
    buttons.forEach((btn, idx) => {
        btn.style.pointerEvents = 'none';
        if (idx === q.correct) btn.style.background = '#2ECC71';
        if (idx === selected && idx !== q.correct) btn.style.background = '#E74C3C';
    });
    
    if (selected === q.correct) {
        feedback.innerHTML = '🎉 Parabéns! Resposta certa!';
        feedback.style.color = '#27AE60';
        seeds += 10;
        score += 10;
    } else {
        feedback.innerHTML = `😕 A certa era: ${q.options[q.correct]}`;
        feedback.style.color = '#E67E22';
    }
    
    updateSeedCounter();
    document.getElementById('nextBtn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        document.getElementById('quizBox').innerHTML = `
            <h2 style="text-align:center; color:#27AE60;">🏆 Quiz Finalizado!</h2>
            <p style="text-align:center; font-size:2rem;">Você fez ${score} pontos!</p>
            <button onclick="location.reload()" class="btn">Jogar Novamente</button>
        `;
        return;
    }
    loadQuestion();
}

function setupForm() {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        document.getElementById('formSuccess').style.display = 'block';
        document.getElementById('formSuccess').innerHTML = `🌟 Parabéns ${nome}! Você ganhou 10 sementes!`;
        seeds += 10;
        updateSeedCounter();
    });
}

// Inicialização
window.onload = function() {
    updateSeedCounter();
    loadQuestion();
    setupForm();
    
    // Mostrar apenas a seção home
    document.querySelectorAll('section').forEach((sec, i) => {
        if (i !== 0) sec.style.display = 'none';
    });
    
    seeds = 15;
    updateSeedCounter();
};
// ====================== BACK TO TOP ======================
const backToTopButton = document.getElementById('backToTop');

function toggleBackToTop() {
    if (window.scrollY > 400) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Eventos
backToTopButton.addEventListener('click', scrollToTop);
window.addEventListener('scroll', toggleBackToTop);