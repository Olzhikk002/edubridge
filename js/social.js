const DEMO_RANKINGS_KEY = "edubridge_demo_rankings_v1";
const DEMO_CHAT_KEY = "edubridge_demo_chat_v1";
const DEMO_NOTIFS_KEY = "edubridge_demo_notifs_v1";

const SOCIAL_TEXT = {
    kk: {
        sectionTitle: "Ұпайлар, Рейтинг және Чат / Хабарламалар (Демо)",
        sectionSubtitle: "1-кезеңдегі браузерлік көрсетілім (демо-деректер мен LocalStorage). Нақты уақыттағы серверлік байланыс 2-кезеңде қосылады.",
        rankingsHeading: "Ұпайлар және Рейтинг (демо)",
        bonusBtn: "+25 ұпай (демо)",
        ptsSuffix: " ұпай",
        chatHeading: "Демо-чат (жергілікті имитация)",
        chatHint: "Хабарламалар тек осы браузердің LocalStorage жадында сақталады.",
        chatPlaceholder: "Хабарлама жазыңыз...",
        sendBtn: "Жіберу",
        youSender: "Сіз (Демо)",
        notifsHeading: "Хабарламалар / Ескертпелер (демо)",
        markReadBtn: "Барлығын оқылды ету",
        statusUnread: "Жаңа",
        statusRead: "Оқылды",
        defaultLeaderboard: [
            { id: "r-1", name: "Әлихан Нұрлан", points: 420 },
            { id: "r-2", name: "Мадина Төлеген", points: 385 },
            { id: "r-3", name: "Санжар Ербол", points: 340 }
        ],
        defaultMessages: [
            { id: "m-1", sender: "Айгүл Серікқызы", text: "Сәлем! Бүгінгі сабақ алдында №12 есепті қарап шығыңыздар.", time: "15:10" },
            { id: "m-2", sender: "Сіз (Демо)", text: "Рақмет, көріп шықтық!", time: "15:12" }
        ],
        defaultNotifs: [
            { id: "n-1", text: "Жаңа демо-тапсырма қосылды: Алгебра 10 есеп", read: false },
            { id: "n-2", text: "Демо-тест нәтижесі Бағалар журналына сақталды", read: true }
        ]
    },
    ru: {
        sectionTitle: "Баллы, Рейтинг и Чат / Уведомления (Демо)",
        sectionSubtitle: "Браузерный просмотр Этапа 1 (демо-данные и LocalStorage). Чат в реальном времени и обмен между пользователями появятся на Этапе 2.",
        rankingsHeading: "Баллы и Рейтинг (демо)",
        bonusBtn: "+25 баллов (демо)",
        ptsSuffix: " баллов",
        chatHeading: "Демо-чат (локальная имитация)",
        chatHint: "Сообщения сохраняются только в LocalStorage текущего браузера.",
        chatPlaceholder: "Введите сообщение...",
        sendBtn: "Отправить",
        youSender: "Вы (Демо)",
        notifsHeading: "Уведомления (демо)",
        markReadBtn: "Отметить все прочитанными",
        statusUnread: "Новое",
        statusRead: "Прочитано",
        defaultLeaderboard: [
            { id: "r-1", name: "Алихан Нурлан", points: 420 },
            { id: "r-2", name: "Мадина Толеген", points: 385 },
            { id: "r-3", name: "Санжар Ербол", points: 340 }
        ],
        defaultMessages: [
            { id: "m-1", sender: "Айгуль Сериккызы", text: "Здравствуйте! Перед занятием просмотрите задачу №12.", time: "15:10" },
            { id: "m-2", sender: "Вы (Демо)", text: "Спасибо, разобрали!", time: "15:12" }
        ],
        defaultNotifs: [
            { id: "n-1", text: "Добавлено демо-задание: Алгебра, 10 задач", read: false },
            { id: "n-2", text: "Результат демо-теста сохранен в журнале оценок", read: true }
        ]
    },
    en: {
        sectionTitle: "Points, Rankings & Chat / Notifications (Demo)",
        sectionSubtitle: "Phase 1 browser preview (demo data and LocalStorage). Real-time messaging and multi-user sync belong to Phase 2.",
        rankingsHeading: "Points & Rankings (demo)",
        bonusBtn: "+25 pts (demo)",
        ptsSuffix: " pts",
        chatHeading: "Demo Chat (local simulation)",
        chatHint: "Messages are stored only in this browser's LocalStorage.",
        chatPlaceholder: "Write a message...",
        sendBtn: "Send",
        youSender: "You (Demo)",
        notifsHeading: "Notifications (demo)",
        markReadBtn: "Mark all as read",
        statusUnread: "Unread",
        statusRead: "Read",
        defaultLeaderboard: [
            { id: "r-1", name: "Alikhan Nurlan", points: 420 },
            { id: "r-2", name: "Madina Tolegen", points: 385 },
            { id: "r-3", name: "Sanjar Yerbol", points: 340 }
        ],
        defaultMessages: [
            { id: "m-1", sender: "Aigul Serikkyzy", text: "Hi! Please review problem #12 before today's session.", time: "15:10" },
            { id: "m-2", sender: "You (Demo)", text: "Thanks, reviewed it!", time: "15:12" }
        ],
        defaultNotifs: [
            { id: "n-1", text: "New demo assignment added: Algebra 10 problems", read: false },
            { id: "n-2", text: "Demo test score saved to Grades log", read: true }
        ]
    }
};

function getSocialLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function loadRankings(t) {
    try {
        const raw = localStorage.getItem(DEMO_RANKINGS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultLeaderboard.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_RANKINGS_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveRankings(items) {
    localStorage.setItem(DEMO_RANKINGS_KEY, JSON.stringify(items));
}

function loadMessages(t) {
    try {
        const raw = localStorage.getItem(DEMO_CHAT_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultMessages.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_CHAT_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveMessages(msgs) {
    localStorage.setItem(DEMO_CHAT_KEY, JSON.stringify(msgs));
}

function loadNotifs(t) {
    try {
        const raw = localStorage.getItem(DEMO_NOTIFS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultNotifs.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_NOTIFS_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveNotifs(notifs) {
    localStorage.setItem(DEMO_NOTIFS_KEY, JSON.stringify(notifs));
}

function formatCurrentTime() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
}

function renderSocialSection() {
    const lang = getSocialLang();
    const t = SOCIAL_TEXT[lang] || SOCIAL_TEXT.kk;

    document.getElementById("socialSectionTitle").textContent = t.sectionTitle;
    document.getElementById("socialSectionSubtitle").textContent = t.sectionSubtitle;
    document.getElementById("rankingsHeading").textContent = t.rankingsHeading;
    document.getElementById("chatHeading").textContent = t.chatHeading;
    document.getElementById("chatHint").textContent = t.chatHint;
    document.getElementById("chatInput").placeholder = t.chatPlaceholder;
    document.getElementById("chatSendBtn").textContent = t.sendBtn;
    document.getElementById("notifsHeading").textContent = t.notifsHeading;
    document.getElementById("markAllReadBtn").textContent = t.markReadBtn;

    const rankings = loadRankings(t).sort((a, b) => b.points - a.points);
    const rankList = document.getElementById("rankingsList");
    if (rankList) {
        rankList.innerHTML = rankings
            .map(
                (entry, idx) => `
                <li class="sa-item">
                    <div class="sa-item-main">
                        <strong>#${idx + 1} ${escapeHTML(entry.name)}</strong>
                        <span class="price-tag">${entry.points}${t.ptsSuffix}</span>
                    </div>
                    <button type="button" class="mini-bonus-btn" data-bonus-id="${entry.id}">${t.bonusBtn}</button>
                </li>
            `
            )
            .join("");

        rankList.querySelectorAll("[data-bonus-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-bonus-id");
                const updated = loadRankings(t).map((item) =>
                    item.id === id ? { ...item, points: Number(item.points) + 25 } : item
                );
                saveRankings(updated);
                renderSocialSection();
            });
        });
    }

    const messages = loadMessages(t);
    const chatBox = document.getElementById("chatMessagesList");
    if (chatBox) {
        chatBox.innerHTML = messages
            .map(
                (msg) => `
                <div class="chat-bubble">
                    <div class="chat-meta">
                        <strong>${escapeHTML(msg.sender)}</strong>
                        <span>${escapeHTML(msg.time)}</span>
                    </div>
                    <p>${escapeHTML(msg.text)}</p>
                </div>
            `
            )
            .join("");
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    const notifs = loadNotifs(t);
    const notifList = document.getElementById("notificationsList");
    if (notifList) {
        notifList.innerHTML = notifs
            .map(
                (n) => `
                <li class="sa-item ${n.read ? "notif-read" : "notif-unread"}">
                    <span class="notif-text">${n.text}</span>
                    <span class="badge">${n.read ? t.statusRead : t.statusUnread}</span>
                </li>
            `
            )
            .join("");
    }
}

function initSocialSection() {
    const t = SOCIAL_TEXT[getSocialLang()] || SOCIAL_TEXT.kk;
    loadRankings(t);
    loadMessages(t);
    loadNotifs(t);

    const chatForm = document.getElementById("demoChatForm");
    if (chatForm) {
        chatForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const input = document.getElementById("chatInput");
            const textVal = input.value.trim();
            if (!textVal) return;

            const currentT = SOCIAL_TEXT[getSocialLang()] || SOCIAL_TEXT.kk;
            let senderName = currentT.youSender;
            const session = getSession();
            if (session && session.name) {
                senderName = session.name;
            }

            const msgs = loadMessages(currentT);
            msgs.push({
                id: `m-${Date.now()}`,
                sender: senderName,
                text: textVal,
                time: formatCurrentTime()
            });
            saveMessages(msgs);
            input.value = "";
            renderSocialSection();
        });
    }

    const markReadBtn = document.getElementById("markAllReadBtn");
    if (markReadBtn) {
        markReadBtn.addEventListener("click", () => {
            const currentT = SOCIAL_TEXT[getSocialLang()] || SOCIAL_TEXT.kk;
            const updated = loadNotifs(currentT).map((item) => ({ ...item, read: true }));
            saveNotifs(updated);
            renderSocialSection();
        });
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(renderSocialSection, 0);
        });
    });

    renderSocialSection();
}

document.addEventListener("DOMContentLoaded", initSocialSection);