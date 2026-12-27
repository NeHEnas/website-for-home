const form = document.getElementById("LoginForm");
form?.addEventListener("submit", async (event) => { event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    
    const res = await fetch("/Back/session.php",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        credentials: "include",
        body: JSON.stringify({username, password})});
    if (res.ok) {window.location.href = "/Front/index.html";}});
if(res.ok) {sessionStorage.setItem("tab_active", "1"); window.location.href = "/Front/index.html";}


