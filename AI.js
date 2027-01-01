const button = document.getElementById("bt");
const entry = document.getElementById("in");

const ai = document.querySelector(".cht");

const chat = document.querySelector(".msg");

function type(text,user) {
    const msgbox = document.createElement("div");
    msgbox.classList.add(user);
    msgbox.textContent = text;
    chat.appendChild(msgbox);

    chat.scrollTop = chat.scrollHeight;
}

function send() {
    const inmsg = entry.value.trim();

    if (inmsg === "") return;

    type(inmsg, "user");

    res(inmsg);

    entry.value = "";

}

entry.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        send();
    }
});

button.addEventListener("click", send);

const API_URL = "https://study-buddy-ibqc.vercel.app/";

async function res(inmsg) {
    const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: inmsg
        })
    });

    const data = await response.json();
    type(data.response, "bot");
}