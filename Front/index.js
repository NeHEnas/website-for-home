//php
const API = {
    session: '/Back/session.php',
    widgets: '/Back/widgets.php',
    termometr: '/Back/termometr.php'
};
//проверка правильности логина и пароля
async function checkAuth() {
    try {
        const response = await fetch(API.session, {
            method: 'GET',
            credentials: 'same-origin',
            cache: 'no-store'
        });
        if (!response.ok) {
            window.location.replace('/Front/login.html');
        }

    } catch {
        window.location.replace('/Front/login.html');
    }
}
checkAuth();
//приветствие
function updateHello() {
    const helloEl = document.getElementById('hello');
    if (!helloEl) return;
    const hour = new Date().getHours();
    let helloText;
    if (hour >= 6 && hour < 12) {
        helloText = 'Доброе утро, Данил!';
    } else if (hour >= 12 && hour < 17) {
        helloText = 'Добрый день, Данил!';
    } else if (hour >= 17 && hour < 22) {
        helloText = 'Добрый вечер, Данил!';
    } else {
        helloText = 'Доброй ночи, Данил!';
    }
    helloEl.textContent = helloText;
}
updateHello();
setInterval(updateHello, 60 * 1000);
//время
function updateTime() {
    const timeEl = document.getElementById('time');
    if (!timeEl) return;
    const formatter = new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const render = () => {
        timeEl.textContent = formatter.format(new Date());
    };
    render();
    setInterval(render, 1000);
}
updateTime();
//дата
function updateDate() {
    const dateEl = document.getElementById('date');
    if (!dateEl) return;
    const formatter = new Intl.DateTimeFormat('ru-RU', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
    const render = () => {
        dateEl.textContent = formatter.format(new Date());
    };
    render();
    setInterval(render, 60 * 1000);
}
updateDate();
//поиск по виджетам
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const widgets = document.querySelectorAll('.main > div');
    if (!searchInput) return;
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        widgets.forEach((widget) => {
            const matches = widget.textContent
                .toLowerCase()
                .includes(query);
            widget.classList.toggle('hidden', !matches);
        });
    });
}
setupSearch();