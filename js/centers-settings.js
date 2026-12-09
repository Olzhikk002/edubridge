const DEMO_SETTINGS_KEY = "edubridge_demo_settings_v1";
const DEMO_CENTER_REQ_KEY = "edubridge_demo_center_request_v1";

const DEMO_CENTERS = [
    {
        id: "c-1",
        badge: {
            kk: "Онлайн & Офлайн • Алматы",
            ru: "Онлайн и офлайн • Алматы",
            en: "Hybrid • Almaty"
        },
        name: "BilimHub Academy",
        summary: {
            kk: "Жоғары сынып оқушыларына арналған бейіндік пәндер, апталық бақылаулар және менторлық қолдау көрсететін орталық.",
            ru: "Центр профильных предметов с еженедельными проверками знаний и поддержкой менторов для старшеклассников.",
            en: "Subject-focused learning center offering weekly assessments and mentor support for high school students."
        },
        tracks: {
            kk: ["Математика & ҰБТ", "Ағылшын тілі", "Физика & Логика"],
            ru: ["Математика и экзамены", "Английский язык", "Физика и логика"],
            en: ["Math & Exam Prep", "English", "Physics & Logic"]
        },
        teachersCount: {
            kk: "11 мұғалім",
            ru: "11 преподавателей",
            en: "11 teachers"
        },
        scheduleNote: {
            kk: "Дүйсенбі–Сенбі • Таңғы және кешкі топтар",
            ru: "Пн–Сб • Утренние и вечерние группы",
            en: "Mon–Sat • Morning & evening cohorts"
        }
    },
    {
        id: "c-2",
        badge: {
            kk: "Онлайн формат • Астана / Онлайн",
            ru: "Онлайн-формат • Астана / Онлайн",
            en: "Online Format • Astana / Online"
        },
        name: "StepUp Logic Center",
        summary: {
            kk: "Алгоритмдік ойлау, Python бағдарламалау және олимпиадалық есептерге арналған құрылымдалған онлайн бағдарламалар.",
            ru: "Структурированные онлайн-программы по алгоритмам, Python и олимпиадным задачам.",
            en: "Structured online tracks covering algorithms, Python coding, and olympiad problem solving."
        },
        tracks: {
            kk: ["Python негіздері", "Алгоритмдер", "Логикалық практикум"],
            ru: ["Основы Python", "Алгоритмы", "Практикум по логике"],
            en: ["Python Basics", "Algorithms", "Logic Lab"]
        },
        teachersCount: {
            kk: "7 мұғалім",
            ru: "7 преподавателей",
            en: "7 teachers"
        },
        scheduleNote: {
            kk: "Сейсенбі–Жексенбі • Интерактивті онлайн-сессиялар",
            ru: "Вт–Вс • Интерактивные онлайн-сессии",
            en: "Tue–Sun • Interactive live sessions"
        }
    }
];

const CS_TEXT = {
    kk: {
        sectionTitle: "Оқу орталықтарының профилі және Баптаулар (Демо)",
        sectionSubtitle: "1-кезеңдегі браузерлік көрсетілім (демо-деректер мен LocalStorage). Деректер тек осы браузерде сақталады.",
        centersProfileHeading: "Оқу орталығының демо-профилі",
        tracksLabel: "Бағыттар:",
        teachersLabel: "Команда:",
        scheduleLabel: "Кесте форматы:",
        requestCenterBtn: "Демо-сұраныс сақтау (LocalStorage)",
        requestSavedPrefix: "Орталыққа демо-сұраныс LocalStorage-та сақталды: ",
        settingsHeading: "Платформа баптаулары (LocalStorage)",
        langSettingLabel: "Интерфейс тілі",
        densitySettingLabel: "Карточкалар аралығы (демо)",
        densitySpacious: "Кең (Spacious)",
        densityCompact: "Ықшам (Compact)",
        resetDemoBtn: "Демо-деректерді бастапқы қалпына келтіру",
        resetConfirmMsg: "Осы браузердегі EduBridge демо-деректері тазартылды. Бетті жаңартуға болады."
    },
    ru: {
        sectionTitle: "Профили учебных центров и Настройки (Демо)",
        sectionSubtitle: "Браузерный просмотр Этапа 1 (демо-данные и LocalStorage). Данные сохраняются только в этом браузере.",
        centersProfileHeading: "Демо-профиль учебного центра",
        tracksLabel: "Направления:",
        teachersLabel: "Команда:",
        scheduleLabel: "Формат расписания:",
        requestCenterBtn: "Сохранить демо-заявку (LocalStorage)",
        requestSavedPrefix: "Демо-заявка в центр сохранена в LocalStorage: ",
        settingsHeading: "Настройки платформы (LocalStorage)",
        langSettingLabel: "Язык интерфейса",
        densitySettingLabel: "Плотность карточек (демо)",
        densitySpacious: "Просторный (Spacious)",
        densityCompact: "Компактный (Compact)",
        resetDemoBtn: "Сбросить демо-данные в браузере",
        resetConfirmMsg: "Демо-данные EduBridge в этом браузере очищены."
    },
    en: {
        sectionTitle: "Learning Center Profiles & Settings (Demo)",
        sectionSubtitle: "Phase 1 browser preview (demo data and LocalStorage). Stored locally in this browser only.",
        centersProfileHeading: "Learning Center Demo Profile",
        tracksLabel: "Tracks:",
        teachersLabel: "Faculty:",
        scheduleLabel: "Schedule format:",
        requestCenterBtn: "Save Demo Inquiry (LocalStorage)",
        requestSavedPrefix: "Center demo inquiry saved to LocalStorage: ",
        settingsHeading: "Platform Settings (LocalStorage)",
        langSettingLabel: "Interface Language",
        densitySettingLabel: "Card Spacing (demo)",
        densitySpacious: "Spacious",
        densityCompact: "Compact",
        resetDemoBtn: "Reset Browser Demo Data",
        resetConfirmMsg: "EduBridge demo data in this browser has been reset."
    }
};

let selectedCenterId = "c-1";

function getCsLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function loadDemoSettings() {
    try {
        const raw = localStorage.getItem(DEMO_SETTINGS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                density: parsed.density === "compact" ? "compact" : "spacious"
            };
        }
    } catch {
        // Fallback
    }
    return { density: "spacious" };
}

function saveDemoSettings(settings) {
    localStorage.setItem(DEMO_SETTINGS_KEY, JSON.stringify(settings));
}

function applyDensitySetting(density) {
    document.body.classList.toggle("compact-cards", density === "compact");
    const select = document.getElementById("densitySelect");
    if (select) {
        select.value = density;
    }
}

function renderCenterProfileView(t, lang) {
    const switcherEl = document.getElementById("centerProfileSwitcher");
    const detailEl = document.getElementById("centerProfileDetail");
    if (!switcherEl || !detailEl) return;

    switcherEl.innerHTML = DEMO_CENTERS.map(
        (center) => `
        <button
            type="button"
            class="filter-btn ${center.id === selectedCenterId ? "active" : ""}"
            data-center-id="${center.id}"
        >
            ${center.name}
        </button>
    `
    ).join("");

    switcherEl.querySelectorAll("[data-center-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
            selectedCenterId = btn.getAttribute("data-center-id");
            renderCentersAndSettings();
        });
    });

    const activeCenter = DEMO_CENTERS.find((c) => c.id === selectedCenterId) || DEMO_CENTERS[0];
    const tracks = activeCenter.tracks[lang] || activeCenter.tracks.kk;

    detailEl.innerHTML = `
        <div class="card-top">
            <span class="badge">${activeCenter.badge[lang] || activeCenter.badge.kk}</span>
            <span class="meta-muted">${activeCenter.teachersCount[lang] || activeCenter.teachersCount.kk}</span>
        </div>
        <h4>${activeCenter.name}</h4>
        <p class="card-desc">${activeCenter.summary[lang] || activeCenter.summary.kk}</p>
        <div class="modal-details">
            <div>
                <strong>${t.tracksLabel}</strong>
                <span>${tracks.join(" • ")}</span>
            </div>
            <div>
                <strong>${t.scheduleLabel}</strong>
                <span>${activeCenter.scheduleNote[lang] || activeCenter.scheduleNote.kk}</span>
            </div>
        </div>
        <button type="button" id="saveCenterReqBtn" class="primary-btn">${t.requestCenterBtn}</button>
        <p id="centerReqStatus" class="auth-feedback success" aria-live="polite"></p>
    `;

    const reqBtn = document.getElementById("saveCenterReqBtn");
    if (reqBtn) {
        reqBtn.addEventListener("click", () => {
            localStorage.setItem(
                DEMO_CENTER_REQ_KEY,
                JSON.stringify({ centerId: activeCenter.id, centerName: activeCenter.name, savedAt: new Date().toISOString() })
            );
            const statusEl = document.getElementById("centerReqStatus");
            if (statusEl) {
                statusEl.textContent = `${t.requestSavedPrefix}${activeCenter.name}`;
            }
        });
    }
}

function renderCentersAndSettings() {
    const lang = getCsLang();
    const t = CS_TEXT[lang] || CS_TEXT.kk;

    document.getElementById("csSectionTitle").textContent = t.sectionTitle;
    document.getElementById("csSectionSubtitle").textContent = t.sectionSubtitle;
    document.getElementById("centersProfileHeading").textContent = t.centersProfileHeading;
    document.getElementById("settingsHeading").textContent = t.settingsHeading;
    document.getElementById("langSettingLabel").textContent = t.langSettingLabel;
    document.getElementById("densitySettingLabel").textContent = t.densitySettingLabel;
    document.getElementById("resetDemoBtn").textContent = t.resetDemoBtn;

    const langSelect = document.getElementById("settingsLangSelect");
    if (langSelect) {
        langSelect.value = lang;
    }

    const densitySelect = document.getElementById("densitySelect");
    if (densitySelect) {
        densitySelect.options[0].textContent = t.densitySpacious;
        densitySelect.options[1].textContent = t.densityCompact;
    }

    renderCenterProfileView(t, lang);
}

function initCentersAndSettings() {
    const settings = loadDemoSettings();
    applyDensitySetting(settings.density);

    const langSelect = document.getElementById("settingsLangSelect");
    if (langSelect) {
        langSelect.addEventListener("change", () => {
            const targetLang = langSelect.value;
            const headerLangBtn = document.querySelector(`[data-lang="${targetLang}"]`);
            if (headerLangBtn) {
                headerLangBtn.click();
            } else if (typeof applyLanguage === "function") {
                applyLanguage(targetLang);
            }
            renderCentersAndSettings();
        });
    }

    const densitySelect = document.getElementById("densitySelect");
    if (densitySelect) {
        densitySelect.addEventListener("change", () => {
            const nextDensity = densitySelect.value === "compact" ? "compact" : "spacious";
            saveDemoSettings({ density: nextDensity });
            applyDensitySetting(nextDensity);
        });
    }

    const resetBtn = document.getElementById("resetDemoBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            const keysToRemove = [
                "edubridge_session",
                "edubridge_token",
                "edubridge_demo_student_tasks",
                "edubridge_demo_schedule_v1",
                "edubridge_demo_assignments_v1",
                "edubridge_demo_grades_v1",
                "edubridge_demo_attendance_v1",
                "edubridge_demo_rankings_v1",
                "edubridge_demo_chat_v1",
                "edubridge_demo_notifs_v1",
                "edubridge_selected_teacher",
                DEMO_CENTER_REQ_KEY,
                DEMO_SETTINGS_KEY
            ];
            keysToRemove.forEach((k) => localStorage.removeItem(k));
            location.reload();
        });
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(renderCentersAndSettings, 0);
        });
    });

    renderCentersAndSettings();
}

document.addEventListener("DOMContentLoaded", initCentersAndSettings);