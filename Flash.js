const answer = document.getElementById("ans");
const question = document.getElementById("qa");
const button = document.getElementById("btn");
const answera = document.getElementById("bac");
const questiona = document.getElementById("fron");
const cards = document.getElementById("flashc");

button.addEventListener("click", () => {
    if (cards.querySelectorAll(".flashcard:not([style*='display: none'])").length >= 6) {
        alert("Maximum limit 6");
        return;
    }

    const newcards = document.querySelector(".flashcard").cloneNode(true);

    newcards.querySelector(".fron").textContent = question.value;
    newcards.querySelector(".bac").textContent = answer.value;

    newcards.style.display = "block";
    cards.appendChild(newcards);

    question.value = "";
    answer.value = "";
    
});

