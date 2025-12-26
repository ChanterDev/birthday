function timeFormat(number) {
    if (number < 10)
        return `0${number}`;
    else
        return number.toString();
}

function refreshTimer(date, textElement) {
    const remaining = new Date(Math.abs(date - Date.now()));
    textElement.innerText = `${timeFormat(remaining.getUTCMonth())}:${timeFormat(remaining.getUTCDate() - 1)}:${timeFormat(remaining.getUTCHours())}:${timeFormat(remaining.getUTCMinutes())}:${timeFormat(remaining.getUTCSeconds())}`;
}

function refreshTimers() {
    birthdays.forEach((v, i, a) => {
        const textElement = document.getElementById(`bd-${v.id}`).querySelector('h1');
        refreshTimer(v.date, textElement);
    });
}

function setUpTimer(date, id, name) {
    const birthdates = document.getElementById("birthdates");
    birthdates.innerHTML += `<div class="birthdate" id="bd-${id}"><label>${name}</label><h1>Time</h1></div>`;
}

const birthdays = [
    {
        date: new Date(2026, 1, 2, 0, 0, 0, 0),
        id: 'my',
        name: "My Birthday!"
    },
];

window.onload = () => {
    birthdays.forEach((v, i, a) => setUpTimer(v.date, v.id, v.name));
    setInterval(refreshTimers, 1000);
};