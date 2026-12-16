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
setinterval(updateHello, 60 * 1000);