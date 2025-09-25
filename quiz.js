const questions = [
  { question: "What does AGI stand for?", options: ["Artificial General Intelligence","Automated Global Interface","Advanced Graph Index","Adaptive Gradient Input"], answer: 0 },
  { question: "Which programming language is most used in AI research?", options: ["Java","Python","C#","Ruby"], answer: 1 },
  { question: "What is the goal of SentientAGI?", options: ["Entertainment","Social Media","Building AGI for Humanity","Only Gaming"], answer: 2 },
  { question: "Which concept describes machines learning from data?", options: ["Deep Learning","Quantum Physics","Photosynthesis","Robotics"], answer: 0 },
  { question: "Which company created GPT models?", options: ["OpenAI","Google","Meta","IBM"], answer: 0 },
  { question: "What is the core difference between AGI and narrow AI?", options: ["AGI can perform any intellectual task","AGI runs only on mobile phones","Narrow AI is stronger","They are the same"], answer: 0 },
  { question: "Which area is NOT a direct application of AI?", options: ["Self-driving cars","Medical diagnosis","Cooking food","Language translation"], answer: 2 },
  { question: "Which of these is a neural network type?", options: ["CNN","HTML","SQL","CSS"], answer: 0 },
  { question: "What does 'training' an AI model mean?", options: ["Feeding it with structured data","Teaching it sports","Installing it on a computer","Writing it in a new language"], answer: 0 },
  { question: "What is the ethical goal of SentientAGI?", options: ["Power and control","Wealth maximization","Benefiting humanity","Only automation"], answer: 2 }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const quizBox = document.getElementById("quiz-box");
const resultEl = document.getElementById("result");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    optionsEl.appendChild(btn);
  });
  progressEl.textContent = `Question ${current + 1} of ${questions.length}`;
}

function checkAnswer(selected) {
  if (selected === questions[current].answer) score++;
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `
    <h2>Quiz Completed 🎉</h2>
    <p>Your Score: <b>${score}</b> / ${questions.length}</p>
    <p>Thanks for contributing to <b>SentientAGI</b> 🚀</p>
  `;
}

showQuestion();
