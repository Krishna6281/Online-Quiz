const allQuestions = [
  { question: "What is the capital of France?", options: ["Berlin", "Paris", "Rome", "Madrid"], answer: "Paris" },
  { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "Leo Tolstoy", "William Shakespeare", "Mark Twain"], answer: "William Shakespeare" },
  { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
  { question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"], answer: "Leonardo da Vinci" },
  { question: "Which gas do humans need to breathe?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], answer: "Oxygen" },
  { question: "What is the currency of Japan?", options: ["Yen", "Won", "Dollar", "Euro"], answer: "Yen" },
  { question: "Which country hosted the 2016 Olympics?", options: ["China", "Brazil", "UK", "Russia"], answer: "Brazil" },
  { question: "Who discovered gravity?", options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"], answer: "Isaac Newton" },
  { question: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"], answer: "New Delhi" },
  { question: "Which continent is the Sahara Desert in?", options: ["Asia", "Africa", "Australia", "Europe"], answer: "Africa" },
  { question: "How many days are there in a leap year?", options: ["365", "366", "364", "367"], answer: "366" },
  { question: "Which element has the symbol O?", options: ["Oxygen", "Gold", "Silver", "Iron"], answer: "Oxygen" },
  { question: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Shark", "Giraffe"], answer: "Blue Whale" },
  { question: "Who is the first Prime Minister of India?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Indira Gandhi", "Rajiv Gandhi"], answer: "Jawaharlal Nehru" },
  { question: "Which organ pumps blood in the human body?", options: ["Liver", "Heart", "Brain", "Kidney"], answer: "Heart" },
  { question: "What is the fastest land animal?", options: ["Cheetah", "Lion", "Horse", "Tiger"], answer: "Cheetah" },
  { question: "Which planet has rings?", options: ["Mars", "Earth", "Saturn", "Venus"], answer: "Saturn" },
  { question: "Which is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Luxembourg"], answer: "Vatican City" },
  { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
  { question: "How many players in a football team?", options: ["9", "10", "11", "12"], answer: "11" },
  { question: "Which is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
  { question: "Who invented the telephone?", options: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla", "Guglielmo Marconi"], answer: "Alexander Graham Bell" },
  { question: "What is H2O commonly known as?", options: ["Hydrogen", "Oxygen", "Water", "Salt"], answer: "Water" },
  { question: "Which is the tallest mountain in the world?", options: ["K2", "Mount Everest", "Kilimanjaro", "Denali"], answer: "Mount Everest" },
  { question: "Which country is famous for pizza?", options: ["India", "Italy", "USA", "France"], answer: "Italy" },
  { question: "What is the boiling point of water?", options: ["50°C", "100°C", "150°C", "200°C"], answer: "100°C" },
  { question: "Which bird is the fastest flyer?", options: ["Eagle", "Falcon", "Parrot", "Owl"], answer: "Falcon" },
  { question: "Which metal is liquid at room temperature?", options: ["Mercury", "Gold", "Iron", "Aluminium"], answer: "Mercury" },
  { question: "Which festival is known as the Festival of Lights?", options: ["Holi", "Christmas", "Diwali", "Eid"], answer: "Diwali" },
  { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], answer: "Au" },
  { question: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], answer: "Mercury" },
  { question: "Who wrote 'To Kill a Mockingbird'?", options: ["J.K. Rowling", "Harper Lee", "Stephen King", "Ernest Hemingway"], answer: "Harper Lee" },
  { question: "What is the largest bone in the human body?", options: ["Femur", "Tibia", "Humerus", "Skull"], answer: "Femur" },
  { question: "Which language is spoken in Brazil?", options: ["Spanish", "Portuguese", "French", "English"], answer: "Portuguese" },
  { question: "How many elements are in the periodic table?", options: ["108", "118", "128", "138"], answer: "118" },
  { question: "What is the main ingredient in guacamole?", options: ["Banana", "Avocado", "Peas", "Cucumber"], answer: "Avocado" },
  { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Thailand", "Japan", "South Korea"], answer: "Japan" },
  { question: "Who was the first woman to win a Nobel Prize?", options: ["Marie Curie", "Rosa Parks", "Florence Nightingale", "Amelia Earhart"], answer: "Marie Curie" },
  { question: "What is the name of the world's largest reef system?", options: ["Great Barrier Reef", "Maldives Coral Reef", "Palau Barrier Reef", "New Caledonia Barrier Reef"], answer: "Great Barrier Reef" },
  { question: "Which animal is known as the 'Ship of the Desert'?", options: ["Horse", "Camel", "Elephant", "Donkey"], answer: "Camel" },
  { question: "In which year did World War II end?", options: ["1943", "1945", "1947", "1950"], answer: "1945" },
  { question: "What is the name of the currency used in Switzerland?", options: ["Euro", "Pound", "Franc", "Lira"], answer: "Franc" },
  { question: "Who painted 'The Starry Night'?", options: ["Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Salvador Dali"], answer: "Vincent van Gogh" },
  { question: "What is the largest desert in the world?", options: ["Gobi Desert", "Sahara Desert", "Arabian Desert", "Antarctic Desert"], answer: "Antarctic Desert" },
  { question: "Which instrument has 88 keys?", options: ["Guitar", "Violin", "Piano", "Harp"], answer: "Piano" },
  { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: "Ottawa" },
  { question: "Which fruit is associated with Isaac Newton's discovery of gravity?", options: ["Orange", "Apple", "Pear", "Banana"], answer: "Apple" },
  { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: "6" },
  { question: "Who is known as the father of computers?", options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"], answer: "Charles Babbage" },
  { question: "What is the largest internal organ in the human body?", options: ["Liver", "Heart", "Brain", "Lungs"], answer: "Liver" },
  { question: "Which country gifted the Statue of Liberty to the United States?", options: ["Spain", "France", "Italy", "United Kingdom"], answer: "France" },
  { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: "Diamond" },
  { question: "Which planet is known as the 'Evening Star'?", options: ["Mars", "Venus", "Jupiter", "Saturn"], answer: "Venus" },
  { question: "How many time zones does Russia have?", options: ["5", "7", "9", "11"], answer: "11" },
  { question: "What is the national animal of Scotland?", options: ["Lion", "Unicorn", "Eagle", "Stag"], answer: "Unicorn" },
  { question: "Which ocean is the smallest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Arctic" },
  { question: "Who discovered penicillin?", options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur", "Robert Koch"], answer: "Alexander Fleming" },
  { question: "What is the capital of Egypt?", options: ["Cairo", "Alexandria", "Luxor", "Giza"], answer: "Cairo" },
  { question: "Which is the only mammal capable of true flight?", options: ["Bat", "Flying Squirrel", "Bird", "Butterfly"], answer: "Bat" },
  { question: "What is the chemical symbol for silver?", options: ["Si", "Sv", "Ag", "Au"], answer: "Ag" },
  { question: "Which planet has the most moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], answer: "Saturn" },
  { question: "Who wrote '1984'?", options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "J.R.R. Tolkien"], answer: "George Orwell" },
  { question: "What is the main language spoken in Argentina?", options: ["Portuguese", "English", "Spanish", "French"], answer: "Spanish" },
  { question: "How many hearts does an octopus have?", options: ["1", "2", "3", "4"], answer: "3" },
  { question: "Which is the world's most populous country?", options: ["India", "United States", "China", "Russia"], answer: "China" },
  { question: "What is the name of the currency used in China?", options: ["Yuan", "Yen", "Won", "Ringgit"], answer: "Yuan" },
  { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"], answer: "George Washington" },
  { question: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
  { question: "What is the capital of South Africa?", options: ["Cape Town", "Johannesburg", "Pretoria", "Durban"], answer: "Pretoria" },
  { question: "Which animal is the national symbol of the United States?", options: ["Eagle", "Lion", "Bear", "Bison"], answer: "Eagle" },
  { question: "How many stripes are on the American flag?", options: ["11", "12", "13", "14"], answer: "13" },
  { question: "What is the largest type of big cat?", options: ["Lion", "Tiger", "Jaguar", "Leopard"], answer: "Tiger" },
  { question: "Which country is known as the Land of the Midnight Sun?", options: ["Sweden", "Norway", "Finland", "Iceland"], answer: "Norway" },
  { question: "Who painted the ceiling of the Sistine Chapel?", options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"], answer: "Michelangelo" },
  { question: "What is the name of the longest river in South America?", options: ["Amazon", "Nile", "Mississippi", "Yangtze"], answer: "Amazon" },
  { question: "Which element has the atomic number 1?", options: ["Oxygen", "Carbon", "Hydrogen", "Helium"], answer: "Hydrogen" },
  { question: "What is the capital of New Zealand?", options: ["Auckland", "Christchurch", "Wellington", "Queenstown"], answer: "Wellington" },
  { question: "How many bones are in the human body?", options: ["196", "206", "216", "226"], answer: "206" },
  { question: "Which planet is the hottest in our solar system?", options: ["Mercury", "Venus", "Mars", "Jupiter"], answer: "Venus" },
  { question: "Who wrote 'The Great Gatsby'?", options: ["F. Scott Fitzgerald", "Ernest Hemingway", "John Steinbeck", "Mark Twain"], answer: "F. Scott Fitzgerald" },
  { question: "What is the largest bird in the world?", options: ["Eagle", "Albatross", "Ostrich", "Emu"], answer: "Ostrich" },
  { question: "Which country is the largest by area?", options: ["China", "United States", "Canada", "Russia"], answer: "Russia" },
  { question: "What is the name of the currency used in India?", options: ["Rupee", "Yen", "Yuan", "Won"], answer: "Rupee" },
  { question: "Who was the first woman to fly solo across the Atlantic Ocean?", options: ["Amelia Earhart", "Bessie Coleman", "Harriet Quimby", "Jacqueline Cochran"], answer: "Amelia Earhart" },
  { question: "Which is the smallest continent by land area?", options: ["Europe", "Australia", "Antarctica", "South America"], answer: "Australia" },
  { question: "What is the chemical symbol for iron?", options: ["Ir", "In", "Fe", "Io"], answer: "Fe" },
  { question: "Which country is home to the kangaroo?", options: ["South Africa", "New Zealand", "Australia", "Argentina"], answer: "Australia" },
  { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], answer: "8" },
  { question: "What is the name of the currency used in Mexico?", options: ["Peso", "Dollar", "Euro", "Real"], answer: "Peso" },
  { question: "Who discovered America?", options: ["Christopher Columbus", "Amerigo Vespucci", "Leif Erikson", "Vasco da Gama"], answer: "Christopher Columbus" },
  { question: "Which is the largest gland in the human body?", options: ["Liver", "Pancreas", "Thyroid", "Adrenal"], answer: "Liver" },
  { question: "What is the capital of Spain?", options: ["Barcelona", "Seville", "Madrid", "Valencia"], answer: "Madrid" },
  { question: "Which animal is known as the King of the Jungle?", options: ["Lion", "Tiger", "Elephant", "Gorilla"], answer: "Lion" },
  { question: "How many chromosomes do humans have?", options: ["42", "44", "46", "48"], answer: "46" },
  { question: "What is the name of the currency used in the United Kingdom?", options: ["Euro", "Dollar", "Pound", "Frank"], answer: "Pound" },
  { question: "Who wrote 'War and Peace'?", options: ["Fyodor Dostoevsky", "Leo Tolstoy", "Anton Chekhov", "Vladimir Nabokov"], answer: "Leo Tolstoy" },
  { question: "Which is the largest island in the world?", options: ["Greenland", "Australia", "Borneo", "Madagascar"], answer: "Greenland" },
  { question: "What is the chemical symbol for sodium?", options: ["So", "Sd", "Na", "No"], answer: "Na" },
  { question: "Which country is known as the Emerald Isle?", options: ["Jamaica", "Ireland", "New Zealand", "Sri Lanka"], answer: "Ireland" },
  { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], answer: "8" },
  { question: "What is the capital of Italy?", options: ["Venice", "Milan", "Rome", "Florence"], answer: "Rome" },
  { question: "Which gas gives plants their green color?", options: ["Chlorine", "Chlorophyll", "Oxygen", "Carbon Dioxide"], answer: "Chlorophyll" },
  { question: "Who was the first man to walk on the moon?", options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], answer: "Neil Armstrong" },
  { question: "What is the largest species of shark?", options: ["Great White Shark", "Hammerhead Shark", "Whale Shark", "Tiger Shark"], answer: "Whale Shark" },
  { question: "Which country is the smallest by area?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: "Vatican City" },
  { question: "What is the name of the currency used in Russia?", options: ["Ruble", "Rouble", "Rubla", "Rublo"], answer: "Ruble" },
  { question: "Who painted 'The Persistence of Memory'?", options: ["Pablo Picasso", "Salvador Dali", "Vincent van Gogh", "Claude Monet"], answer: "Salvador Dali" },
  { question: "Which is the fastest bird on land?", options: ["Emu", "Ostrich", "Roadrunner", "Peregrine Falcon"], answer: "Ostrich" },
  { question: "What is the capital of Germany?", options: ["Munich", "Berlin", "Hamburg", "Frankfurt"], answer: "Berlin" },
  { question: "How many elements are in the periodic table?", options: ["108", "118", "128", "138"], answer: "118" }
];

const questions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 5);

let currentQuestion = 0;
let score = 0;
let time = 30;
let timer;
let userAnswers = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const quizContainer = document.getElementById("quiz-container");

function loadQuestion() {
  clearInterval(timer);
  time = 30;
  timeEl.textContent = time;
  timer = setInterval(updateTimer, 1000);

  const q = questions[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.onclick = () => selectAnswer(option);
    optionsEl.appendChild(button);
  });
  
  nextBtn.style.display = "none";
}

function selectAnswer(selected) {
  // Clear any previous selections
  const buttons = optionsEl.querySelectorAll(".option-btn");
  buttons.forEach(button => {
    button.classList.remove("selected");
  });
  
  // Highlight the selected option
  buttons.forEach(button => {
    if (button.textContent === selected) {
      button.classList.add("selected");
    }
  });
  
  // Enable the next button
  nextBtn.style.display = "block";
  
  // Store the user's answer
  userAnswers[currentQuestion] = selected;
}

function checkAnswer() {
  const selected = userAnswers[currentQuestion];
  const correct = questions[currentQuestion].answer;
  
  if (selected === correct) {
    score++;
  }
}

function updateTimer() {
  time--;
  timeEl.textContent = time;
  if (time <= 0) {
    clearInterval(timer);
    if (!userAnswers[currentQuestion]) {
      userAnswers[currentQuestion] = "No answer";
    }
    nextQuestion();
  }
}

function nextQuestion() {
  checkAnswer();
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    quizEnd();
  }
}

function quizEnd() {
  clearInterval(timer);
  quizContainer.innerHTML = `
    <h2>Quiz Finished!</h2>
    <p class="score-display">Your score: ${score} / ${questions.length}</p>
    <button id="show-answers-btn" class="show-answers-btn">Show Questions & Answers</button>
    <div id="answers-container" class="answers-container"></div>
  `;
  
  document.getElementById("show-answers-btn").addEventListener("click", showAllQuestionsAndAnswers);
}

function showAllQuestionsAndAnswers() {
  const answersContainer = document.getElementById("answers-container");
  answersContainer.innerHTML = "<h3>All Questions and Answers:</h3>";
  
  questions.forEach((q, index) => {
    const userAnswer = userAnswers[index];
    const isCorrect = userAnswer === q.answer;
    
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question-review");
    if (!isCorrect) {
      questionDiv.classList.add("incorrect");
    }
    
    questionDiv.innerHTML = `
      <p><strong>${index + 1}. ${q.question}</strong></p>
      <p>Your answer: <span class="${isCorrect ? 'correct-text' : 'incorrect-text'}">${userAnswer}</span></p>
      ${!isCorrect ? `<p>Correct answer: <span class="correct-text">${q.answer}</span></p>` : ''}
      <hr>
    `;
    
    answersContainer.appendChild(questionDiv);
  });
  
  // Hide the show answers button after clicking
  document.getElementById("show-answers-btn").style.display = "none";
}

nextBtn.addEventListener("click", nextQuestion);

loadQuestion();