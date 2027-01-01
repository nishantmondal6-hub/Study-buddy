const ent = document.getElementById("int");
const but = document.getElementById("con");
const qw = document.getElementById("ques");
const subj = document.getElementById("sub");

const e = document.getElementById("a");
const f = document.getElementById("b");
const g = document.getElementById("c");
const h = document.getElementById("d");

let currentQuestion = 0;

let questions = [];

function snd() {
    const wee = ent.value.trim();

    if (wee === "") return;
    res(wee);
    ent.value = "";

}



but.addEventListener("click", () => {
    snd();
});

const API_URL = "https://study-buddy-ibqc.vercel.app";


async function res(inmsg) {
    const respo = await fetch(`${API_URL}/quiz`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
          topic: inmsg
        })
    });

    const data = await respo.json();

    const quiz = JSON.parse(data.quiz);

    questions = quiz.questions;

    console.log(questions);

    any();
}

function any() {
    qw.textContent = questions[currentQuestion].question;

    const options = questions[currentQuestion].options;
  

    e.textContent = options[0];
    f.textContent = options[1];
    g.textContent = options[2];
    h.textContent = options[3];

    const radio = document.querySelectorAll(`input[name="answer"]`);
    radio.forEach((input, i) => {
        input.value = options[i];
        input.checked = false;
    });

}

subj.addEventListener("click", () => {
    const selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {
        alert("Please Select an Answer");
        return;
    } 
    
    const options = questions[currentQuestion].options;
    const answer = questions[currentQuestion].answer.trim();

    const letters = ["A", "B", "C", "D"];

    const correctAnswer = letters.includes(answer.toUpperCase())
    ? options[letters.indexOf(answer.toUpperCase())]
    : answer;

        if (selected.value.trim().toLowerCase() === correctAnswer.trim().toLowerCase()) {
            alert("correct");
            currentQuestion++;

            if (currentQuestion < questions.length) {
                any();

            } else {
        alert("Quiz completed");
            }
    } else {
        alert("wrong try again");
    }
});
