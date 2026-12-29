const loginForm = document.getElementById('loginForm');
loginForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const submitButton = loginForm.querySelector(
        'button[type="submit"]');
    if (!username || !password) return;
    if (submitButton) {submitButton.disabled = true;}
    try {const response = await fetch('/Back/session.php', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'same-origin',
            body: JSON.stringify({username, password})});
        if (response.ok) {window.location.replace('/Front/index.html');}
    } catch {
    } finally {
        if (submitButton) {submitButton.disabled = false;}
    }
});