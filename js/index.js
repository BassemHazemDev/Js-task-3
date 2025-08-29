class Question {
    constructor(questionid, questiontitle, queopt1, queopt2, queopt3, answer) {
        this.questionid = questionid;
        this.questiontitle = questiontitle;
        this.queopt1 = queopt1;
        this.queopt2 = queopt2;
        this.queopt3 = queopt3;
        this.answer = answer;
    }
}

var q1 = new Question("q1", "what is HTML?", "Hyber text markup language", "Hyber text markdown language", "Hyber text mookup language", "Hyber text markup language");
var q2 = new Question("q2", "what is CSS?", "Cascading style sheet", "Hyber text markdown language", "Hyber text mookup language", "Cascading style sheet");
var q3 = new Question("q3", "what is JS?", "Javascript", "Typescript", "Jscript", "Javascript");
var q4 = new Question("q4", "What is the DOM?", "Document Object Model", "Data Object Model", "Document Oriented Model", "Document Object Model");
var q5 = new Question("q5", "What does API stand for?", "Application Programming Interface", "Automated Program Interface", "Application Process Integration", "Application Programming Interface");
var q6 = new Question("q6", "What is a closure in JavaScript?", "A function with access to its outer scope", "A way to close browser tabs", "A CSS property", "A function with access to its outer scope");
var q7 = new Question("q7", "What is npm?", "Node Package Manager", "New Project Manager", "Node Process Manager", "Node Package Manager");
var q8 = new Question("q8", "What is React?", "A JavaScript library for building UIs", "A programming language", "A database system", "A JavaScript library for building UIs");
var q9 = new Question("q9", "What is JSON?", "JavaScript Object Notation", "JavaScript Oriented Notation", "JavaScript Operation Network", "JavaScript Object Notation");
var q10 = new Question("q10", "What is a promise in JavaScript?", "An object representing eventual completion", "A declaration of intent", "A type of variable", "An object representing eventual completion");
var q11 = new Question("q11", "What is TypeScript?", "Typed superset of JavaScript", "A new programming language", "A testing framework", "Typed superset of JavaScript");
var q12 = new Question("q12", "What is a callback function?", "A function passed as an argument", "A function that calls back", "A return function", "A function passed as an argument");
var q13 = new Question("q13", "What is ES6?", "ECMAScript 2015", "Extended Script 6", "Enhanced Script 6", "ECMAScript 2015");
var q14 = new Question("q14", "What is Babel?", "JavaScript compiler", "A testing framework", "A package manager", "JavaScript compiler");
var q15 = new Question("q15", "What is a framework?", "A structure for building applications", "A programming language", "A design pattern", "A structure for building applications");

var timeLeft = 120;
var timerId;

document.addEventListener('DOMContentLoaded', () => {
    var questionsarr = [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14, q15];
    
    shuffleArray(questionsarr);

    var outputtext = "";
    var questionid = 1;
    for (const quest of questionsarr) {
        outputtext += `
        <div class="question">
            <h2> Q${questionid} : ${quest.questiontitle}</h2>
            <div class="answer"><input type="radio" name="${quest.questionid}" value="${quest.queopt1}"> ${quest.queopt1}</div>
            <div class="answer"><input type="radio" name="${quest.questionid}" value="${quest.queopt2}"> ${quest.queopt2}</div>
            <div class="answer"><input type="radio" name="${quest.questionid}" value="${quest.queopt3}"> ${quest.queopt3}</div>
            ${questionid === questionsarr.length ? '' : '<div class="seperator"></div>'}
        </div>
        `;
        questionid++;
    }

    document.getElementById("questions").innerHTML = outputtext;

    document.forms["form1"].addEventListener("submit", function (e) {
        e.preventDefault();
        checkResult(questionsarr);
    });
    
    startTimer(questionsarr);
});


function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function checkResult(questionsarr) {
    clearInterval(timerId);

    var score = 0;
    for (const quest of questionsarr) {
        var selectedOption = document.querySelector(`input[name="${quest.questionid}"]:checked`);
        if (selectedOption) {
            var userAns = selectedOption.value;
            if (userAns == quest.answer) {
                score++;
            }
        }
    }

    document.forms["form1"].classList.add("hide");
    
    var result = document.getElementById("result");
    result.classList.add("result");
    if (score >= questionsarr.length / 2) {
        result.innerHTML = "Your score is " + score + ". You are good!";
        result.style.color = "green";
    } else {
        result.innerHTML = "Your score is " + score + ". Try again!";
        result.style.color = "red";
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateDisplays() {
    document.getElementById('countdown').innerHTML = formatTime(timeLeft);
}

function endQuiz(questionsarr) {
    clearInterval(timerId);
    alert("Time's up! The quiz has ended.");
    checkResult(questionsarr);
}

function startTimer(questionsarr) {
    updateDisplays();
    timerId = setInterval(() => {
        timeLeft--;
        updateDisplays();
        if (timeLeft <= 0) {
            endQuiz(questionsarr);
        }
    }, 1000);
}