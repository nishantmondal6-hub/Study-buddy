const ent = document.getElementById("int");
const but = document.getElementById("con");
const qw = document.getElementById("ques");

const e = document.getElementById("a");
const f = document.getElementById("b");
const g = document.getElementById("c");
const h = document.getElementById("d");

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

const API_URL = "http://127.0.0.1:8000";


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
    qw.textContent = questions[0].question;

    const options = questions[0].options;

    e.textContent = options[0];
    f.textContent = options[1];
    g.textContent = options[2];
    h.textContent = options[3];
}
