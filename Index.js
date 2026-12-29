
const caldates = document.querySelector('.dates');
const monthYear = document.getElementById('hed');
const prevMonth = document.getElementById('prev');
const nextMonth = document.getElementById('next');

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'
];

function renderCalendar(month, year) {
    caldates.innerHTML = '';
    monthYear.textContent = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    for (let i=0; i < firstDay; i++) {
        const blank = document.createElement('div');
        caldates.appendChild(blank);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.textContent = i;
        
        if (
            i === today.getDate() &&
            year === today.getFullYear() &&
            month === today.getMonth()
        ) {
            day.classList.add('current-date');
        }
        caldates.appendChild(day);
    }
}

renderCalendar(currentMonth, currentYear);

prevMonth.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {

        currentMonth = 11;
        currentYear--;

    }
    renderCalendar(currentMonth, currentYear);

});

nextMonth.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11){
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar(currentMonth, currentYear);
});
caldates.addEventListener('click', (e) => {
    if (e.target.textContent !== '') {
       console.log("clicked");
    }
});





const newTaskInput = document.querySelector(".to-do Input");
const tasksDiv = document.querySelector(".tasks");
let deleteTasks, editTasks, tasks;
let updateNote = "";
let count;

window.onload = () => {
    updateNote = "";
    count = Object.keys(localStorage).length;
    displayTasks();
};

const displayTasks = () => {
    tasksDiv.style.display = "block";
    tasksDiv.innerHTML = "";


    let tasks = Object.keys(localStorage);
    tasks = tasks.sort();

    for (let key of tasks) {
        let classValue = "";

        let value = localStorage.getItem(key);
        let taskInnerDiv = document.createElement("div");
        taskInnerDiv.classList.add("task");
        taskInnerDiv.setAttribute("id", key);
        taskInnerDiv.innerHTML = `<span id="taskname">${key.split("_")[1]}</span>`;
        let editButton = document.createElement("button");
        editButton.classList.add("edit");
        editButton.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`;
        if (!JSON.parse(value)) {
            editButton.style.visibility = "visible";

        } else {
            editButton.style.visibility = "hidden";
            taskInnerDiv.classList.add("completed");
        }
        taskInnerDiv.appendChild(editButton);
        let deletebutton = document.createElement("button");
        deletebutton.classList.add("delete");
        deletebutton.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        taskInnerDiv.appendChild(deletebutton);
        tasksDiv.appendChild(taskInnerDiv);
        }



deleteTasks = document.getElementsByClassName("delete");

Array.from(deleteTasks).forEach((element, index) => {
element.addEventListener("click", (e) => {
e.stopPropagation()
let parent = element.parentElement;
removeTask(parent.id);
parent.remove();
count -= 1;


});
});

      
    
        editTasks = document.getElementsByClassName("edit");
        Array.from(editTasks).forEach((element, index) => {
        element.addEventListener("click", (e) => {
        e.stopPropagation();
        disableButtons(true);

        let parent = element.parentElement;
        newTaskInput.value = parent.querySelector("#taskname").innerText;
        updateNote = parent.id;
        parent.remove();

    });
});

   
    tasks = document.querySelectorAll(".task");
    tasks.forEach((element, index) => {
        element.onclick = () => {
            if (element.classList.contains("completed")) {
                updateStorage(element.id.split("_")[0], element.innerText, false);
            } else {
                updateStorage(element.id.split("_")[0], element.innerText, true);
        }}
    });
};




const disableButtons = (bool) => {
    let editButtons = document.getElementsByClassName("edit");
    Array.from(editButtons).forEach((element) => {
    element.disabled = bool;

});

};

const removeTask = (taskValue) => {
    localStorage.removeItem(taskValue);
    displayTasks();
};

document.querySelector(".to-do button").addEventListener("click", () => {
    disableButtons(false);
    if (newTaskInput.value.length == 0) {
        alert("Please Enter A Task");

    } else {
        if (updateNote == "") {
            updateStorage(count, newTaskInput.value, false);

        } else {
            let existingCount = updateNote.split("_")[0];
            removeTask(updateNote);
            updateStorage(existingCount, newTaskInput.value, false);
            updateNote = "";
        }
        count += 1;
        newTaskInput.value = "";

    }
});

const updateStorage = (task, taskValue, completed) => {
    localStorage.setItem(
        `${task}_${taskValue}`,
        JSON.stringify(completed)
    );
    displayTasks();
};
  