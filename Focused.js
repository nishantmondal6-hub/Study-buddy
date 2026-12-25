const changea = document.getElementById("short");
const changeb = document.getElementById("long");
const changec = document.getElementById("normal");

const worka = document.getElementById("pomodoro-timer");
const workb = document.getElementById("short-timer");
const workc = document.getElementById("long-timer");

const timers = document.querySelectorAll(".TimerDisplay");
 


const starts = document.getElementById("Start");
const stops = document.getElementById("Pause");
const resets = document.getElementById("Reset");

let currentTimer = null
let myInterval = null



function hideAll() {
    timers.forEach((timer) => {
        timer.style.display = "none"
    })
}


function showDefaultTimer() {
    worka.style.display = "block"
    workb.style.display = "none"
    workc.style.display = "none"

    worka.style.display = "block";
    
    changec.classList.add("active");
    changeb.classList.remove("active");
    changea.classList.remove("active");

    currentTimer = worka;

}

showDefaultTimer()

function selectTimer(timer, button) {
    if (currentTimer === timer) {
        return;

    }
 
 hideAll();

currentTimer = timer;
timer.style.display = "block";

changea.classList.remove("active");
changeb.classList.remove("active");
changec.classList.remove("active");

button.classList.add("active");

}


changea.addEventListener("click", () => {
    selectTimer(workb, changea);
  
});





changeb.addEventListener("click", () => {
   selectTimer(workc, changeb);

   
});




changec.addEventListener("click", () => {
    selectTimer(worka, changec);
    
});

function startTimer(TimerDisplay) {
    if(myInterval) {
        clearInterval(myInterval)
    }

    let [minutes, seconds] = TimerDisplay.getAttribute("data-duration").split(":").map(Number);
    let timerDuration = minutes * 60 + seconds;

    let durationInMilliseconds = timerDuration * 1000;
    let endTimestamp = Date.now() + durationInMilliseconds;

    myInterval = setInterval(() => {
        let remaining = endTimestamp - Date.now();

        if(remaining <= 0) {
            clearInterval(myInterval)
            TimerDisplay.querySelector(".time").textContent = "00:00";
           

            const alram = new Audio("sound.wav");
            alram.play()
        } else {
            const minutes = Math.floor(remaining / 60000)
            const seconds = Math.floor((remaining % 60000) / 1000).toFixed(0)
            const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`
            TimerDisplay.querySelector(".time").textContent = formattedTime;

    }

}, 1000);
}
starts.addEventListener("click", () => {
    if(currentTimer) {
        startTimer(currentTimer)

    }
});