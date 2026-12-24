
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