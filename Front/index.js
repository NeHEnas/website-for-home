//php
const API = {
    me: "/Back/session.php",
    logout: "/Back/session.php",
    widgets: "/Back/widgets.php",
    termometr: "/Back/termometr.php",
};
//приветствие в зависимости от времени суток
function updateHello() {
    const helloEl = document.getElementById("hello")
    if (!helloEl) return
    const hour = new Date().getHours();
    let helloText = "";
    if (hour >= 6 && hour < 12) {helloText = "Доброе утро, Данил!";}
    else if (hour >= 12 && hour < 17) {helloText = "Добрый день, Данил!";}
    else if (hour >= 17 && hour < 22) {helloText = "Добрый вечер, Данил!";}
    else {helloText = "Доброй ночи, Данил!";}
    helloEl.textContent = helloText;   
}
updateHello();
setInterval(updateHello, 60 * 1000);
//время
function updateTime() {
    const timeEl = document.getElementById("time")
    if (!timeEl) return
    const timeFormatter = new Intl.DateTimeFormat("ru-Ru", { hour: "2-digit", minute: "2-digit", second: "2-digit", });

function renderTime() {
    timeEl.textContent = timeFormatter.format(new Date());
}
    renderTime();
    setInterval(renderTime, 1000);
}
updateTime();
//дата
function updateDate(){
    const dateEl = document.getElementById("date")
    if (!dateEl) return
    const dateFormatter = new Intl.DateTimeFormat("ru-Ru", { weekday: "long", day: "2-digit", month: "long", year: "numeric"});
function renderDate() { dateEl.textContent = dateFormatter.format(new Date());}
    renderDate();
    setInterval(renderDate, 1000);
}
updateDate();
//поиск
function setupSearch() {
    const searchInput = document.getElementById("searchInput");
    const widgets = document.querySelectorAll(".main > div");
    if (!searchInput) return;
    
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();
        
        widgets.forEach(widget => {
            const text = widget.textContent.toLowerCase();
            const isMatch = text.includes(query);
            widget.classList.toggle("hidden", !isMatch);
         });
    });
}
setupSearch();
//Отлючение сессии при закрытии вкладки
async function checkAuth() {
    if (!sessionStorage.getItem("tab_active")) {await fetch(API.logout, {method: "DELETE", credentials: "include"}); window.location.href = "/Front/login.html"; return;}
    if (!res.ok) {window.location.href = "/Front/login.html";}
}
checkAuth();