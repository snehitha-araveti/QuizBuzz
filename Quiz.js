// DOM Elements
const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('resultsContainer');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('optionsContainer');
const nextButton = document.getElementById('nextBtn');
const timerElement = document.getElementById('timer');
const timeElement = document.getElementById('time');
const timerProgressElement = document.getElementById('timerProgress');
const currentQuestionElement = document.getElementById('currentQuestion');
const totalQuestionsElement = document.getElementById('totalQuestions');
const progressBar = document.getElementById('progressBar');
const categoryTag = document.getElementById('categoryTag');
const finalScoreElement = document.getElementById('finalScore');
const categoryResultsElement = document.getElementById('categoryResults');
const restartButton = document.getElementById('restartBtn');

// Quiz Variables
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let selectedCategory = '';
let shuffledQuestions = [];
let userAnswers = [];
let categoryScores = {
    science: 0,
    history: 0,
    technology: 0,
    art: 0,
    geography: 0,
    sports: 0
};
let questionsAnsweredPerCategory = {
    science: 0,
    history: 0,
    technology: 0,
    art: 0,
    geography: 0,
    sports: 0
};

// Enhanced quiz questions (5 per category)
const questions = {
    science: [
        {
            question: "Which planet in our solar system is known for having the most extensive ring system?",
            options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
            answer: 1,
            explanation: "Saturn has the most spectacular ring system, with seven rings and several gaps and divisions between them."
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            answer: 2,
            explanation: "The symbol Au comes from the Latin word for gold, 'aurum'."
        },
        {
            question: "Which gas is most abundant in Earth's atmosphere?",
            options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
            answer: 2,
            explanation: "Nitrogen makes up about 78% of Earth's atmosphere, while oxygen is about 21%."
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Quartz"],
            answer: 2,
            explanation: "Diamond is the hardest known natural material on the Mohs scale of mineral hardness."
        },
        {
            question: "Which scientist developed the theory of relativity?",
            options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
            answer: 1,
            explanation: "Albert Einstein developed both the special and general theories of relativity."
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            options: ["1943", "1945", "1947", "1950"],
            answer: 1,
            explanation: "World War II ended in 1945 with the surrender of Germany in May and Japan in September."
        },
        {
            question: "Who was the first president of the United States?",
            options: ["Thomas Jefferson", "John Adams", "George Washington", "Abraham Lincoln"],
            answer: 2,
            explanation: "George Washington served as the first U.S. president from 1789 to 1797."
        },
        {
            question: "Which ancient civilization built the pyramids of Giza?",
            options: ["Romans", "Greeks", "Egyptians", "Mayans"],
            answer: 2,
            explanation: "The ancient Egyptians built the pyramids of Giza as tombs for pharaohs."
        },
        {
            question: "When did the Berlin Wall fall?",
            options: ["1985", "1989", "1991", "1995"],
            answer: 1,
            explanation: "The Berlin Wall fell on November 9, 1989, marking the beginning of German reunification."
        },
        {
            question: "Who wrote the 'I Have a Dream' speech?",
            options: ["Malcolm X", "Martin Luther King Jr.", "Rosa Parks", "Barack Obama"],
            answer: 1,
            explanation: "Martin Luther King Jr. delivered his famous 'I Have a Dream' speech in 1963 during the March on Washington."
        }
    ],
    technology: [
        {
            question: "What does 'HTML' stand for?",
            options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
            answer: 0,
            explanation: "HTML stands for Hyper Text Markup Language, the standard markup language for web pages."
        },
        {
            question: "Which company created the iPhone?",
            options: ["Microsoft", "Samsung", "Apple", "Google"],
            answer: 2,
            explanation: "Apple introduced the first iPhone in 2007, revolutionizing the smartphone industry."
        },
        {
            question: "What year was Facebook launched?",
            options: ["2002", "2004", "2006", "2008"],
            answer: 1,
            explanation: "Facebook was launched in 2004 by Mark Zuckerberg while he was a student at Harvard."
        },
        {
            question: "What does 'CPU' stand for in computing?",
            options: ["Central Processing Unit", "Computer Processing Unit", "Central Power Unit", "Core Processing Unit"],
            answer: 0,
            explanation: "CPU stands for Central Processing Unit, often called the 'brain' of the computer."
        },
        {
            question: "Which programming language is known as the 'language of the web'?",
            options: ["Python", "Java", "C++", "JavaScript"],
            answer: 3,
            explanation: "JavaScript is the primary language for web interactivity and runs in all modern web browsers."
        }
    ],
    art: [
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
            answer: 2,
            explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century, and it's now displayed in the Louvre."
        },
        {
            question: "Which art movement is Salvador Dalí associated with?",
            options: ["Impressionism", "Surrealism", "Cubism", "Expressionism"],
            answer: 1,
            explanation: "Salvador Dalí was a prominent figure in the Surrealist movement, known for his bizarre and dreamlike images."
        },
        {
            question: "What is the name of the famous sculpture by Michelangelo depicting a biblical hero?",
            options: ["The Thinker", "David", "Pieta", "Moses"],
            answer: 1,
            explanation: "Michelangelo's David is a masterpiece of Renaissance sculpture created between 1501-1504."
        },
        {
            question: "Which artist cut off part of his own ear?",
            options: ["Pablo Picasso", "Claude Monet", "Vincent van Gogh", "Edvard Munch"],
            answer: 2,
            explanation: "Vincent van Gogh famously cut off part of his left ear in 1888 during a mental health crisis."
        },
        {
            question: "What is the primary period of William Shakespeare's work?",
            options: ["Victorian Era", "Elizabethan Era", "Edwardian Era", "Renaissance"],
            answer: 1,
            explanation: "Shakespeare wrote during the Elizabethan Era (1558-1603), named after Queen Elizabeth I."
        }
    ],
    geography: [
        {
            question: "What is the longest river in the world?",
            options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
            answer: 1,
            explanation: "The Nile River is approximately 6,650 km (4,130 mi) long, flowing through 11 countries in northeastern Africa."
        },
        {
            question: "Which country has the most natural lakes?",
            options: ["Canada", "Russia", "USA", "Finland"],
            answer: 0,
            explanation: "Canada has over 2 million lakes, covering about 7.6% of the country's land area."
        },
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            answer: 2,
            explanation: "Canberra was purpose-built as Australia's capital in 1908 as a compromise between rivals Sydney and Melbourne."
        },
        {
            question: "Which desert is the largest in the world?",
            options: ["Sahara", "Arabian", "Gobi", "Antarctic"],
            answer: 3,
            explanation: "The Antarctic Desert is the largest, covering about 14.2 million square kilometers (5.5 million square miles)."
        },
        {
            question: "Which mountain range includes Mount Everest?",
            options: ["Andes", "Rockies", "Alps", "Himalayas"],
            answer: 3,
            explanation: "Mount Everest is part of the Himalayas, located on the border between Nepal and Tibet."
        }
    ],
    sports: [
        {
            question: "In which sport would you perform a 'slam dunk'?",
            options: ["Tennis", "Basketball", "Volleyball", "Soccer"],
            answer: 1,
            explanation: "A slam dunk is a basketball move where a player jumps and scores by putting the ball directly through the basket."
        },
        {
            question: "How many players are on a baseball team's defensive lineup?",
            options: ["7", "9", "11", "13"],
            answer: 1,
            explanation: "A baseball team has 9 defensive positions: pitcher, catcher, first baseman, second baseman, third baseman, shortstop, and three outfielders."
        },
        {
            question: "Which country has won the most FIFA World Cup titles?",
            options: ["Germany", "Brazil", "Italy", "Argentina"],
            answer: 1,
            explanation: "Brazil has won the FIFA World Cup 5 times (1958, 1962, 1970, 1994, 2002)."
        },
        {
            question: "What is the maximum break possible in snooker?",
            options: ["147", "155", "167", "180"],
            answer: 0,
            explanation: "The maximum break in snooker is 147, achieved by potting all 15 reds with 15 blacks (120), then all six colors (27)."
        },
        {
            question: "Which athlete has won the most Olympic gold medals?",
            options: ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Larisa Latynina"],
            answer: 1,
            explanation: "Michael Phelps has won 23 Olympic gold medals, the most by any athlete in history."
        }
    ]
};

// Initialize the quiz
function initQuiz() {
    // Get category from URL parameter or select randomly
    const urlParams = new URLSearchParams(window.location.search);
    selectedCategory = urlParams.get('category') || getRandomCategory();
    
    // Prepare questions
    const allQuestions = [];
    Object.keys(questions).forEach(category => {
        if (selectedCategory === 'all' || category === selectedCategory) {
            allQuestions.push(...questions[category]);
        }
    });
    
    // Shuffle questions and select 10
    shuffledQuestions = shuffleArray(allQuestions).slice(0, 10);
    totalQuestionsElement.textContent = shuffledQuestions.length;
    
    // Set initial progress
    updateProgress();
    
    // Start with first question
    showQuestion();
    startTimer();
}

// Get random category
function getRandomCategory() {
    const categories = Object.keys(questions);
    return categories[Math.floor(Math.random() * categories.length)];
}

// Shuffle array
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Display current question
function showQuestion() {
    resetState();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    
    // Update UI with question data
    questionElement.textContent = currentQuestion.question;
    questionElement.className = 'question ' + getCategoryClass(currentQuestion) + '-question';
    
    // Update category tag
    const category = getQuestionCategory(currentQuestion);
    categoryTag.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    categoryTag.className = 'category-tag ' + category + '-bg';
    
    // Create option elements
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset timer
    resetTimer();
}

// Get category class for a question
function getCategoryClass(question) {
    return getQuestionCategory(question);
}

// Determine which category a question belongs to
function getQuestionCategory(question) {
    for (const category in questions) {
        if (questions[category].includes(question)) {
            return category;
        }
    }
    return 'science'; // default
}

// Reset question state
function resetState() {
    nextButton.disabled = true;
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// Select an option
function selectOption(index) {
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const options = Array.from(document.querySelectorAll('.option'));
    const selectedOption = options[index];
    const isCorrect = index === currentQuestion.answer;
    
    // Disable all options
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    // Mark selected option
    selectedOption.classList.add('selected');
    
    // Mark correct answer
    options[currentQuestion.answer].classList.add('correct');
    
    // Mark wrong answer if incorrect
    if (!isCorrect) {
        selectedOption.classList.add('wrong');
    } else {
        // Update score
        score++;
        const category = getQuestionCategory(currentQuestion);
        categoryScores[category]++;
        
        // Celebrate correct answer
        createConfetti();
    }
    
    // Track user answer
    userAnswers.push({
        question: currentQuestion.question,
        selectedOption: currentQuestion.options[index],
        correctOption: currentQuestion.options[currentQuestion.answer],
        isCorrect,
        explanation: currentQuestion.explanation
    });
    
    // Track category
    const category = getQuestionCategory(currentQuestion);
    questionsAnsweredPerCategory[category]++;
    
    // Enable next button
    nextButton.disabled = false;
    
    // Stop timer
    clearInterval(timer);
}

// Start timer
function startTimer() {
    resetTimer();
    timer = setInterval(() => {
        timeLeft--;
        timeElement.textContent = timeLeft;
        timerProgressElement.style.transform = `scaleX(${timeLeft / 15})`;
        
        // Update timer style based on remaining time
        if (timeLeft <= 5) {
            timerElement.classList.add('danger');
            timerElement.classList.remove('warning');
        } else if (timeLeft <= 10) {
            timerElement.classList.add('warning');
            timerElement.classList.remove('danger');
        }
        
        // Time's up
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeElement.textContent = '0';
            timerProgressElement.style.transform = 'scaleX(0)';
            
            // Automatically move to next question
            if (currentQuestionIndex < shuffledQuestions.length - 1) {
                nextQuestion();
            } else {
                showResults();
            }
        }
    }, 1000);
}

// Reset timer
function resetTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timeElement.textContent = timeLeft;
    timerProgressElement.style.transform = 'scaleX(1)';
    timerElement.className = 'timer';
}

// Move to next question
function nextQuestion() {
    currentQuestionIndex++;
    updateProgress();
    
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
        startTimer();
    } else {
        showResults();
    }
}

// Update progress bar and counter
function updateProgress() {
    const progressPercent = (currentQuestionIndex / shuffledQuestions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    
    // Update progress bar color based on current category
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    if (currentQuestion) {
        const category = getQuestionCategory(currentQuestion);
        progressBar.className = 'progress-bar ' + category + '-progress';
    }
}

// Show final results
function showResults() {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    // Display final score
    finalScoreElement.textContent = `${score}/${shuffledQuestions.length}`;
    
    // Display category results
    categoryResultsElement.innerHTML = '';
    for (const category in categoryScores) {
        if (questionsAnsweredPerCategory[category] > 0) {
            const categoryElement = document.createElement('div');
            categoryElement.className = 'category-score';
            categoryElement.innerHTML = `
                <div style="color: ${getCategoryColor(category)}; font-size: 1.2rem;">${category.charAt(0).toUpperCase() + category.slice(1)}</div>
                <div>${categoryScores[category]}/${questionsAnsweredPerCategory[category]}</div>
            `;
            categoryResultsElement.appendChild(categoryElement);
        }
    }
}

// Get category color
function getCategoryColor(category) {
    const colors = {
        science: '#00cec9',
        history: '#e17055',
        technology: '#0984e3',
        art: '#fd79a8',
        geography: '#00b894',
        sports: '#fdcb6e'
    };
    return colors[category] || '#6c5ce7';
}

// Create confetti effect
function createConfetti() {
    const colors = ['#fdcb6e', '#e17055', '#00cec9', '#fd79a8', '#a29bfe'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Event listeners
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', () => {
    location.reload();
});

// Initialize quiz when page loads
window.addEventListener('load', initQuiz);