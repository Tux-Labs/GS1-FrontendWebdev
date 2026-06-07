//* Animação de Scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('section').forEach((section) => {
  observer.observe(section);
});
// Sombra do Header ao scrollar
const header = document.querySelector('.siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});


//? QUIZ SCRIPT

const quiz = {
  currentQuestion: 0,
  score: 0,

  questions: [
    {
      question: "Qual é a principal função do Protocolo: Éden?",
      options: [
        "Explorar superfícies planetárias com robôs autônomos",
        "Viabilizar a produção autônoma de alimentos em ambientes hostis",
        "Desenvolver trajes espaciais de nova geração",
        "Mapear asteroides próximos à Terra",
      ],
      correct: 1,
    },
    {
      question: "Qual tecnologia o Protocolo: Éden utiliza para ajustar variáveis biológicas em milissegundos?",
      options: [
        "Satélites de comunicação quântica",
        "Reatores de fusão nuclear compactos",
        "Uma rede neural de sensores de última geração",
        "Algoritmos de navegação orbital",
      ],
      correct: 2,
    },
    {
      question: "Durante a simulação marciana, quantos tripulantes foram sustentados pelo sistema por 180 dias?",
      options: [
        "2 tripulantes",
        "4 tripulantes",
        "6 tripulantes",
        "10 tripulantes",
      ],
      correct: 2,
    },
    {
      question: "Qual é a taxa de reciclagem de água alcançada pelo Protocolo: Éden?",
      options: [
        "85.0%",
        "92.7%",
        "95.5%",
        "99.2%",
      ],
      correct: 3,
    },
    {
      question: "Qual dos seguintes NÃO é um desafio enfrentado pelo Protocolo: Éden no espaço profundo?",
      options: [
        "Radiação cósmica",
        "Flutuações de temperatura extremas",
        "Excesso de oxigênio atmosférico",
        "Ausência de pressão e gases vitais",
      ],
      correct: 2,
    },
  ],

  init() {
    document.getElementById("quizStart").addEventListener("click", () => {
      this.currentQuestion = 0;
      this.score = 0;
      this.renderQuestion();
    });
  },

  renderQuestion() {
    const q = this.questions[this.currentQuestion];
    const total = this.questions.length;

    document.getElementById("quizInner").innerHTML = `
      <div class="quizProgress">
        <span class="quizProgressLabel">Pergunta ${this.currentQuestion + 1} de ${total}</span>
      </div>

      <p class="quizQuestion">${q.question}</p>

      <ul class="quizOptions">
        <li><button class="quizOption" data-index="0">${q.options[0]}</button></li>
        <li><button class="quizOption" data-index="1">${q.options[1]}</button></li>
        <li><button class="quizOption" data-index="2">${q.options[2]}</button></li>
        <li><button class="quizOption" data-index="3">${q.options[3]}</button></li>
      </ul>
    `;

    document.querySelectorAll(".quizOption").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.handleAnswer(parseInt(e.currentTarget.dataset.index));
      });
    });
  },

  handleAnswer(selected) {
    const q = this.questions[this.currentQuestion];
    const isCorrect = selected === q.correct;
    if (isCorrect) this.score++;

    const buttons = document.querySelectorAll(".quizOption");
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correct) btn.classList.add("quizOptionCorrect");
      else if (i === selected && !isCorrect) btn.classList.add("quizOptionWrong");
    });

    setTimeout(() => {
      this.currentQuestion++;
      if (this.currentQuestion < this.questions.length) {
        this.renderQuestion();
      } else {
        this.renderResult();
      }
    }, 1000);
  },

  renderResult() {
    const total = this.questions.length;

    document.getElementById("quizInner").innerHTML = `
      <div class="quizResult">
        <span class="quizResultValue">${this.score}<span class="quizResultTotal">/${total}</span></span>
      </div>
    `;
  },
};

document.addEventListener("DOMContentLoaded", () => quiz.init());