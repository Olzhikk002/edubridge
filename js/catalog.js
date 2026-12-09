const CATALOG_API_BASE = "/api";
const SELECTED_TEACHER_KEY = "edubridge_selected_teacher";

const SUBJECT_BADGES = {
    math: {
        kk: "Математика & Алгебра",
        ru: "Математика и алгебра",
        en: "Math & Algebra"
    },
    english: {
        kk: "Ағылшын тілі & IELTS",
        ru: "Английский язык и IELTS",
        en: "English & IELTS"
    },
    code: {
        kk: "Бағдарламалау & Алгоритмдер",
        ru: "Программирование и алгоритмы",
        en: "Programming & Algorithms"
    }
};

const CATALOG_UI_TEXT = {
    kk: {
        filterAll: "Барлығы",
        filterMath: "Математика",
        filterEnglish: "Ағылшын тілі",
        filterCode: "Бағдарламалау",
        viewProfile: "Профильді көру",
        serverNotice: "Деректер PostgreSQL базасынан алынды. Жеке ('private') мұғалімдер бөтендерге көрсетілмейді.",
        formatLabel: "Формат:",
        scheduleLabel: "Шамамен кесте:",
        selectBtn: "Сұраныс қалдыру",
        selectedStatus: "Таңдалған мұғалім LocalStorage-та сақталды: ",
        closeBtn: "Жабу",
        modeGroupLabel: "Көп оқушы (group)",
        modePrivateLabel: "Жеке сабақ (private)",
        experienceLabel: "Тәжірибе: белсенді оқытушы",
        priceLabel: "Келісім бойынша",
        loadingText: "Мұғалімдер тізімі жүктелуде...",
        emptyText: "Көрсетілетін мұғалімдер табылмады.",
        loadErrorText: "Каталогты жүктеу мүмкін болмады. Backend (`npm start`) қосулы тұрғанын тексеріңіз."
    },
    ru: {
        filterAll: "Все",
        filterMath: "Математика",
        filterEnglish: "Английский язык",
        filterCode: "Программирование",
        viewProfile: "Открыть профиль",
        serverNotice: "Данные загружены из PostgreSQL. Преподаватели в режиме 'private' скрыты от посторонних.",
        formatLabel: "Формат:",
        scheduleLabel: "Примерное расписание:",
        selectBtn: "Оставить заявку",
        selectedStatus: "Выбранный преподаватель сохранен в LocalStorage: ",
        closeBtn: "Закрыть",
        modeGroupLabel: "Много учеников (group)",
        modePrivateLabel: "Индивидуально (private)",
        experienceLabel: "Опыт: активный преподаватель",
        priceLabel: "По договоренности",
        loadingText: "Загрузка списка преподавателей...",
        emptyText: "Подходящие преподаватели не найдены.",
        loadErrorText: "Не удалось загрузить каталог. Проверьте, запущен ли backend (`npm start`)."
    },
    en: {
        filterAll: "All",
        filterMath: "Math",
        filterEnglish: "English",
        filterCode: "Programming",
        viewProfile: "View Profile",
        serverNotice: "Loaded from PostgreSQL. 'private' teachers are hidden from unauthorized users.",
        formatLabel: "Format:",
        scheduleLabel: "Typical slots:",
        selectBtn: "Send Request",
        selectedStatus: "Selected teacher saved in LocalStorage: ",
        closeBtn: "Close",
        modeGroupLabel: "Multiple Students (group)",
        modePrivateLabel: "Private Lesson (private)",
        experienceLabel: "Experience: active instructor",
        priceLabel: "By arrangement",
        loadingText: "Loading teachers...",
        emptyText: "No teachers found.",
        loadErrorText: "Failed to load catalog. Make sure backend (`npm start`) is running."
    }
};

let activeSubjectFilter = "all";
let activeModalTeacherId = null;
let catalogTeachers = [];
let catalogError = "";
let isCatalogLoading = false;

function getCurrentLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function normalizeTeacherFromApi(row, lang) {
    const ui = CATALOG_UI_TEXT[lang] || CATALOG_UI_TEXT.kk;
    const subjectKey = ["math", "english", "code"].includes(row.subject) ? row.subject : "code";
    const mode = row.teaching_mode === "private" ? "private" : "group";
    const modeLabel = mode === "private" ? ui.modePrivateLabel : ui.modeGroupLabel;
    const subjectBadge =
        (SUBJECT_BADGES[subjectKey] && (SUBJECT_BADGES[subjectKey][lang] || SUBJECT_BADGES[subjectKey].kk)) ||
        subjectKey;

    const teacherName = row.name || "Мұғалім";
    const ratingVal = row.rating !== undefined && row.rating !== null ? String(row.rating) : "5.0";

    return {
        id: String(row.id),
        userId: row.user_id,
        subject: subjectKey,
        teachingMode: mode,
        rating: ratingVal,
        priceText: ui.priceLabel,
        experienceText: ui.experienceLabel,
        badgeText: `${subjectBadge} • ${modeLabel}`,
        nameText: teacherName,
        shortDescText: `${modeLabel} форматында сабақ беретін мұғалім.`,
        bioText: `${teacherName} — ${subjectBadge} бағыты бойынша оқытушы (${modeLabel}).`,
        formatText: modeLabel,
        scheduleText: "Келісім бойынша"
    };
}

async function fetchCatalogTeachers() {
    const grid = document.getElementById("teachersGrid");
    const lang = getCurrentLang();
    const ui = CATALOG_UI_TEXT[lang] || CATALOG_UI_TEXT.kk;

    isCatalogLoading = true;
    catalogError = "";
    if (grid) {
        grid.innerHTML = `<p class="catalog-status">${escapeHTML(ui.loadingText)}</p>`;
    }

    try {
        const res = await fetch(`${CATALOG_API_BASE}/teachers`, { headers: authHeaders() });
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.error || ui.loadErrorText);
        }

        const rows = Array.isArray(data.teachers) ? data.teachers : [];
        catalogTeachers = rows.map((r) => normalizeTeacherFromApi(r, lang));
    } catch (err) {
        catalogTeachers = [];
        catalogError = err && err.message ? err.message : ui.loadErrorText;
    } finally {
        isCatalogLoading = false;
        renderTeachersGrid();
    }
}

function renderFilterButtons() {
    const filterContainer = document.getElementById("teacherFilters");
    if (!filterContainer) return;

    const lang = getCurrentLang();
    const ui = CATALOG_UI_TEXT[lang] || CATALOG_UI_TEXT.kk;

    const filters = [
        { key: "all", label: ui.filterAll },
        { key: "math", label: ui.filterMath },
        { key: "english", label: ui.filterEnglish },
        { key: "code", label: ui.filterCode }
    ];

    filterContainer.innerHTML = filters
        .map(
            (f) => `
            <button
                type="button"
                class="filter-btn ${activeSubjectFilter === f.key ? "active" : ""}"
                data-subject="${f.key}"
            >
                ${f.label}
            </button>
        `
        )
        .join("");

    filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeSubjectFilter = btn.getAttribute("data-subject");
            renderFilterButtons();
            renderTeachersGrid();
        });
    });
}

function renderTeachersGrid() {
    const grid = document.getElementById("teachersGrid");
    if (!grid) return;

    const lang = getCurrentLang();
    const ui = CATALOG_UI_TEXT[lang] || CATALOG_UI_TEXT.kk;

    if (isCatalogLoading) {
        grid.innerHTML = `<p class="catalog-status">${escapeHTML(ui.loadingText)}</p>`;
        return;
    }

    if (catalogError) {
        grid.innerHTML = `<p class="catalog-status error">${escapeHTML(catalogError)}</p>`;
        return;
    }

    const filtered =
        activeSubjectFilter === "all"
            ? catalogTeachers
            : catalogTeachers.filter((t) => t.subject === activeSubjectFilter);

    if (filtered.length === 0) {
        grid.innerHTML = `<p class="catalog-status">${escapeHTML(ui.emptyText)}</p>`;
        return;
    }

    grid.innerHTML = filtered
        .map(
            (teacher) => `
            <article class="info-card">
                <div class="card-top">
                    <span class="badge">${escapeHTML(teacher.badgeText)}</span>
                    <span class="rating-pill">★ ${escapeHTML(teacher.rating)}</span>
                </div>
                <h4>${escapeHTML(teacher.nameText)}</h4>
                <p class="card-desc">${escapeHTML(teacher.shortDescText)}</p>
                <div class="card-meta">
                    <span>${escapeHTML(teacher.experienceText)}</span>
                    <span class="price-tag">${escapeHTML(teacher.priceText)}</span>
                </div>
                <button
                    type="button"
                    class="card-action-btn"
                    data-teacher-id="${escapeHTML(teacher.id)}"
                >
                    ${ui.viewProfile}
                </button>
            </article>
        `
        )
        .join("");

    grid.querySelectorAll(".card-action-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-teacher-id");
            openTeacherProfile(id);
        });
    });
}

function openTeacherProfile(teacherId) {
    const teacher = catalogTeachers.find((t) => t.id === String(teacherId));
    const modal = document.getElementById("teacherModal");
    if (!teacher || !modal) return;

    activeModalTeacherId = teacher.id;
    const lang = getCurrentLang();
    const ui = CATALOG_UI_TEXT[lang] || CATALOG_UI_TEXT.kk;

    document.getElementById("modalBadge").textContent = teacher.badgeText;
    document.getElementById("modalRating").textContent = `★ ${teacher.rating}`;
    document.getElementById("modalName").textContent = teacher.nameText;
    document.getElementById("modalBio").textContent = teacher.bioText;
    document.getElementById("modalFormatLabel").textContent = ui.formatLabel;
    document.getElementById("modalFormatValue").textContent = teacher.formatText;
    document.getElementById("modalScheduleLabel").textContent = ui.scheduleLabel;
    document.getElementById("modalScheduleValue").textContent = teacher.scheduleText;
    document.getElementById("modalPrice").textContent = teacher.priceText;
    document.getElementById("modalDemoNote").textContent = ui.serverNotice;
    document.getElementById("modalSelectBtn").textContent = ui.selectBtn;
    document.getElementById("modalCloseBtn").textContent = ui.closeBtn;
    document.getElementById("modalStatus").textContent = "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closeTeacherProfile() {
    const modal = document.getElementById("teacherModal");
    if (!modal) return;

    activeModalTeacherId = null;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

function initTeacherCatalog() {
    const modal = document.getElementById("teacherModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    const selectBtn = document.getElementById("modalSelectBtn");

    if (closeBtn) {
        closeBtn.addEventListener("click", closeTeacherProfile);
    }

    if (modal) {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                closeTeacherProfile();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && activeModalTeacherId) {
            closeTeacherProfile();
        }
    });

    if (selectBtn) {
        selectBtn.addEventListener("click", () => {
            if (!activeModalTeacherId) return;
            const teacher = catalogTeachers.find((t) => t.id === activeModalTeacherId);
            if (!teacher) return;

            const lang = getCurrentLang();
            const ui = CATALOG_UI_TEXT[lang] || CATALOG_UI_TEXT.kk;

            localStorage.setItem(
                SELECTED_TEACHER_KEY,
                JSON.stringify({
                    id: teacher.id,
                    name: teacher.nameText,
                    savedAt: new Date().toISOString()
                })
            );

            const statusEl = document.getElementById("modalStatus");
            if (statusEl) {
                statusEl.textContent = `${ui.selectedStatus}${teacher.nameText}`;
            }
        });
    }

    document.addEventListener("edubridge:session-change", () => {
        fetchCatalogTeachers();
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(() => {
                renderFilterButtons();
                fetchCatalogTeachers();
                if (activeModalTeacherId) {
                    openTeacherProfile(activeModalTeacherId);
                }
            }, 0);
        });
    });

    renderFilterButtons();
    fetchCatalogTeachers();
}

document.addEventListener("DOMContentLoaded", initTeacherCatalog);