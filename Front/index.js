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

function updateTime() {
    const timeEl = document.getElementById("time")
    if (!timeEl) return
    const timeFormatter = new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit", second: "2-digit", });

function renderTime() {
    timeEl.textContent = timeFormatter.format(new Date());
}
    renderTime();
    setInterval(renderTime, 1000);

}
updateTime();