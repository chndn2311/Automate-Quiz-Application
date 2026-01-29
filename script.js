const questionBank = {
    math: {
        easy: [
            { q: "5 + 3?", o: ["6","8","9"], a: "8" },
            { q: "10 - 4?", o: ["6","5","4"], a: "6" }
        ],
        medium: [
            { q: "25 × 4?", o: ["50","100","75"], a: "100" },
            { q: "Square of 15?", o: ["215","225","235"], a: "225" }
        ],
        hard: [
            { q: "12 × 12?", o: ["124","144","154"], a: "144" },
            { q: "50²?", o: ["2000","2500","3000"], a: "2500" }
        ]
    },
    gk: {
        easy: [
            { q: "Capital of India?", o: ["Delhi","Mumbai","Pune"], a: "Delhi" },
            { q: "Sun rises in?", o: ["West","East","North"], a: "East" }
        ],
        medium: [
            { q: "Red Planet?", o: ["Mars","Jupiter","Saturn"], a: "Mars" },
            { q: "Currency of Japan?", o: ["Yuan","Yen","Won"], a: "Yen" }
        ],
        hard: [
            { q: "UN founded year?", o: ["1945","1939","1950"], a: "1945" },
            { q: "Largest ocean?", o: ["Indian","Pacific","Atlantic"], a: "Pacific" }
        ]
    }
};

let questions, index = 0, score = 0, correct = 0, wrong = 0, timer, timeLeft = 10, times = [];

function startQuiz() {
    questions = questionBank[category.value][difficulty.value];
    setup.classList.add("hidden");
    quiz.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    resetTimer();
    progress.innerText = `Question ${index+1} of ${questions.length}`;
    question.innerText = questions[index].q;
    options.innerHTML = "";

    questions[index].o.forEach(opt => {
        let btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(opt);
        options.appendChild(btn);
    });
}

function selectAnswer(ans) {
    if(ans === questions[index].a){
        score++;
        correct++;
    } else {
        wrong++;
    }
    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    times.push(10 - timeLeft);
    index++;
    if(index < questions.length) loadQuestion();
    else submitQuiz();
}

function submitQuiz(){
    clearInterval(timer);
    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    scoreText.innerText = `Final Score: ${score}/${questions.length}`;
    correctText.innerText = `Correct Answers: ${correct}`;
    wrongText.innerText = `Incorrect Answers: ${wrong}`;

    new Chart(chart, {
        type: 'pie',
        data: {
            labels: ["Correct","Wrong"],
            datasets: [{ data: [correct, wrong] }]
        }
    });
}

function resetTimer(){
    timeLeft = 10;
    timerFill.style.width = "100%";
    timer = setInterval(()=>{
        timeLeft--;
        timerFill.style.width = (timeLeft*10)+"%";
        if(timeLeft === 0) nextQuestion();
    },1000);
}
