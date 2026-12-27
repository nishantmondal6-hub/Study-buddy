const button = document.getElementById("btn");
const entry = document.getElementById("in");
const msg = document.getElementById("us");
const chat = document.querySelector(".chat-container");

function send(in,user) {
    const inmsg = entry.value.trim();

    if (msg === "") return;

    hello()
   
}

button.addEventListener("click", () => {
    send();
})