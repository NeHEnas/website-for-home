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
    if (!searchInput) return;
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        const widgets = mainContainer.querySelectorAll('.widget-card');
        widgets.forEach((widget) => {
            const matches = widget.textContent
                .toLowerCase()
                .includes(query);
            widget.classList.toggle('hidden', !matches);
        });
    });
}
setupSearch();

//эту хуйню я не понимаю, что она делает, но пусть будет чат сказал мне лень самому этой хуйней заниматься
const mainContainer = document.getElementById('WidgetList');
const createBtn = document.getElementById('createWidgetBtn');
const modal = document.getElementById('widgetModal');
const modalTitle = document.getElementById('modalTitle');
const widgetForm = document.getElementById('widgetForm');
const closeModalBtn = document.getElementById('closeModalBtn');

const widgetIdInput = document.getElementById('widgetId');
const widgetTitleInput = document.getElementById('widgetTitle');
const widgetDescInput = document.getElementById('widgetDesc');
const widgetImageInput = document.getElementById('widgetImage');

let widgetsState = [];
let draggedEl = null;

async function loadWidgets() {
    if (!mainContainer) return;
    try {
        const res = await fetch(API.widgets, { credentials: 'same-origin', cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        widgetsState = data.widgets || [];
        renderWidgets();
    } catch (e) {
        console.error('Ошибка загрузки виджетов:', e);
    }
}

function renderWidgets() {
    mainContainer.innerHTML = '';
    widgetsState.forEach((w) => {
        const card = document.createElement('div');
        card.className = 'widget-card';
        card.draggable = true;
        card.dataset.id = w.id;

        const imgHtml = w.image ? `<img src="${escapeHtml(w.image)}" alt="">` : '';
        card.innerHTML = `
            ${imgHtml}
            <h4>${escapeHtml(w.title)}</h4>
            <p>${escapeHtml(w.description)}</p>
            <div class="widget-actions">
                <button type="button" class="btn-edit">редактировать</button>
                <button type="button" class="btn-delete">удалить</button>
            </div>
        `;

        card.querySelector('.btn-edit').addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(w);
        });

        card.querySelector('.btn-delete').addEventListener('click', async (e) => {
            e.stopPropagation();
            await deleteWidget(w.id);
        });

        card.addEventListener('dragstart', () => {
            draggedEl = card;
            card.classList.add('dragging');
        });

        card.addEventListener('dragend', async () => {
            card.classList.remove('dragging');
            draggedEl = null;
            await saveOrder();
        });

        card.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (!draggedEl || draggedEl === card) return;
            const rect = card.getBoundingClientRect();
            const after = (e.clientY - rect.top) > rect.height / 2;
            mainContainer.insertBefore(draggedEl, after ? card.nextSibling : card);
        });

        mainContainer.appendChild(card);
    });
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.dispatchEvent(new Event('input'));
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function openModal(widget = null) {
    modalTitle.textContent = widget ? 'Редактировать виджет' : 'Новый виджет';
    widgetIdInput.value = widget ? widget.id : '';
    widgetTitleInput.value = widget ? widget.title : '';
    widgetDescInput.value = widget ? widget.description : '';
    widgetImageInput.value = widget ? widget.image : '';
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

createBtn?.addEventListener('click', () => openModal(null));
closeModalBtn?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

widgetForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = widgetIdInput.value ? Number(widgetIdInput.value) : null;
    const payload = {
        id,
        title: widgetTitleInput.value.trim(),
        description: widgetDescInput.value.trim(),
        image: widgetImageInput.value.trim()
    };

    const res = await fetch(API.widgets, {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        closeModal();
        await loadWidgets();
    }
});

async function deleteWidget(id) {
    const res = await fetch(`${API.widgets}?id=${id}`, {
        method: 'DELETE',
        credentials: 'same-origin'
    });
    if (res.ok) await loadWidgets();
}

async function saveOrder() {
    const order = Array.from(mainContainer.querySelectorAll('.widget-card'))
        .map((el) => Number(el.dataset.id));
    await fetch(API.widgets, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ order })
    });
}

loadWidgets();