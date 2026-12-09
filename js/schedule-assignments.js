const DEMO_SCHEDULE_KEY = "edubridge_demo_schedule_v1";
const DEMO_ASSIGNMENTS_KEY = "edubridge_demo_assignments_v1";
const DAY_ORDER = { mon: 1, tue: 2, wed: 3 };
const SA_TEXT = {
    kk: {
        sectionTitle: "Сабақ кестесі және Тапсырмаларды басқару (Демо)",
        sectionSubtitle: "1-кезеңдегі браузерлік көрсетілім (демо-деректер мен LocalStorage). Деректер тек осы браузерде сақталады.",
        scheduleHeading: "Сабақ кестесі",
        filterAllDays: "Барлық күн",
        filterMon: "Дүйсенбі",
        filterTue: "Сейсенбі",
        filterWed: "Сәрсенбі",
        addLessonTitle: "Жаңа демо-сабақ қосу",
        dayLabel: "Күн",
        timeLabel: "Уақыт",
        subjectLabel: "Пән / Тақырып",
        teacherLabel: "Мұғалім",
        addLessonBtn: "Кестеге қосу",
        assignmentsHeading: "Тапсырмаларды басқару",
        assignTitleLabel: "Тапсырма атауы",
        assignDueLabel: "Мерзімі",
        assignStatusLabel: "Күйі",
        createAssignBtn: "Тапсырма қосу",
        statusTodo: "Жоспарда",
        statusDoing: "Орындалуда",
        statusDone: "Тапсырылды",
        deleteBtn: "Өшіру",
        emptySchedule: "Таңдалған күнге сабақ табылмады.",
        emptyAssignments: "Әзірге тапсырма жоқ.",
        defaultLessons: [
            { id: "l-1", day: "mon", time: "17:00", topic: "Математика — Квадрат теңдеулер", teacher: "Айгүл Серікқызы" },
            { id: "l-2", day: "tue", time: "16:00", topic: "Ағылшын тілі — Speaking практикасы", teacher: "Данияр Нұрланұлы" },
            { id: "l-3", day: "wed", time: "18:00", topic: "Python — Функциялар мен тізімдер", teacher: "Әсел Маратқызы" }
        ],
        defaultAssignments: [
            { id: "a-1", title: "Алгебра: 10 есепті шығару", due: "2026-12-05", status: "doing" },
            { id: "a-2", title: "IELTS Writing: Task 1 эссе нобайы", due: "2026-12-07", status: "todo" },
            { id: "a-3", title: "HTML/CSS: Бейімделген карточка жасау", due: "2026-12-02", status: "done" }
        ]
    },
    ru: {
        sectionTitle: "Расписание занятий и Управление заданиями (Демо)",
        sectionSubtitle: "Браузерный просмотр Этапа 1 (демо-данные и LocalStorage). Данные хранятся только в этом браузере.",
        scheduleHeading: "Расписание занятий",
        filterAllDays: "Все дни",
        filterMon: "Понедельник",
        filterTue: "Вторник",
        filterWed: "Среда",
        addLessonTitle: "Добавить демо-занятие",
        dayLabel: "День",
        timeLabel: "Время",
        subjectLabel: "Предмет / Тема",
        teacherLabel: "Преподаватель",
        addLessonBtn: "Добавить в расписание",
        assignmentsHeading: "Управление заданиями",
        assignTitleLabel: "Название задания",
        assignDueLabel: "Срок",
        assignStatusLabel: "Статус",
        createAssignBtn: "Добавить задание",
        statusTodo: "В планах",
        statusDoing: "В работе",
        statusDone: "Сдано",
        deleteBtn: "Удалить",
        emptySchedule: "На выбранный день занятий нет.",
        emptyAssignments: "Заданий пока нет.",
        defaultLessons: [
            { id: "l-1", day: "mon", time: "17:00", topic: "Математика — Квадратные уравнения", teacher: "Айгуль Сериккызы" },
            { id: "l-2", day: "tue", time: "16:00", topic: "Английский язык — Практика Speaking", teacher: "Данияр Нурланулы" },
            { id: "l-3", day: "wed", time: "18:00", topic: "Python — Функции и списки", teacher: "Асель Мараткызы" }
        ],
        defaultAssignments: [
            { id: "a-1", title: "Алгебра: решить 10 задач", due: "2026-12-05", status: "doing" },
            { id: "a-2", title: "IELTS Writing: черновик Task 1", due: "2026-12-07", status: "todo" },
            { id: "a-3", title: "HTML/CSS: адаптивная карточка", due: "2026-12-02", status: "done" }
        ]
    },
    en: {
        sectionTitle: "Lesson Schedules & Assignment Management (Demo)",
        sectionSubtitle: "Phase 1 browser preview (demo data and LocalStorage). Stored locally in this browser only.",
        scheduleHeading: "Lesson Schedule",
        filterAllDays: "All Days",
        filterMon: "Monday",
        filterTue: "Tuesday",
        filterWed: "Wednesday",
        addLessonTitle: "Add Demo Lesson",
        dayLabel: "Day",
        timeLabel: "Time",
        subjectLabel: "Subject / Topic",
        teacherLabel: "Teacher",
        addLessonBtn: "Add to Schedule",
        assignmentsHeading: "Assignment Management",
        assignTitleLabel: "Assignment Title",
        assignDueLabel: "Due Date",
        assignStatusLabel: "Status",
        createAssignBtn: "Add Assignment",
        statusTodo: "To Do",
        statusDoing: "In Progress",
        statusDone: "Submitted",
        deleteBtn: "Delete",
        emptySchedule: "No lessons found for the selected day.",
        emptyAssignments: "No assignments yet.",
        defaultLessons: [
            { id: "l-1", day: "mon", time: "17:00", topic: "Math — Quadratic Equations", teacher: "Aigul Serikkyzy" },
            { id: "l-2", day: "tue", time: "16:00", topic: "English — Speaking Practice", teacher: "Daniyar Nurlanuly" },
            { id: "l-3", day: "wed", time: "18:00", topic: "Python — Functions & Lists", teacher: "Assel Maratkyzy" }
        ],
        defaultAssignments: [
            { id: "a-1", title: "Algebra: solve 10 practice problems", due: "2026-12-05", status: "doing" },
            { id: "a-2", title: "IELTS Writing: Task 1 outline", due: "2026-12-07", status: "todo" },
            { id: "a-3", title: "HTML/CSS: responsive card layout", due: "2026-12-02", status: "done" }
        ]
    }
};

let activeDayFilter = "all";

function getSaLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function getDayLabel(dayKey, t) {
    if (dayKey === "mon") return t.filterMon;
    if (dayKey === "tue") return t.filterTue;
    if (dayKey === "wed") return t.filterWed;
    return t.filterAllDays;
}

function loadLessons(t) {
    try {
        const raw = localStorage.getItem(DEMO_SCHEDULE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultLessons.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_SCHEDULE_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveLessons(lessons) {
    localStorage.setItem(DEMO_SCHEDULE_KEY, JSON.stringify(lessons));
}

function loadAssignments(t) {
    try {
        const raw = localStorage.getItem(DEMO_ASSIGNMENTS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultAssignments.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_ASSIGNMENTS_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveAssignments(assignments) {
    localStorage.setItem(DEMO_ASSIGNMENTS_KEY, JSON.stringify(assignments));
}

function renderDayFilters(t) {
    const container = document.getElementById("scheduleDayFilters");
    if (!container) return;

    const days = ["all", "mon", "tue", "wed"];
    container.innerHTML = days
        .map(
            (day) => `
            <button
                type="button"
                class="filter-btn ${activeDayFilter === day ? "active" : ""}"
                data-day="${day}"
            >
                ${getDayLabel(day, t)}
            </button>
        `
        )
        .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeDayFilter = btn.getAttribute("data-day");
            renderScheduleAndAssignments();
        });
    });
}

function renderScheduleAndAssignments() {
    const lang = getSaLang();
    const t = SA_TEXT[lang] || SA_TEXT.kk;

    document.getElementById("saSectionTitle").textContent = t.sectionTitle;
    document.getElementById("saSectionSubtitle").textContent = t.sectionSubtitle;
    document.getElementById("scheduleHeading").textContent = t.scheduleHeading;
    document.getElementById("addLessonTitle").textContent = t.addLessonTitle;
    document.getElementById("lessonDayLabel").textContent = t.dayLabel;
    document.getElementById("lessonTimeLabel").textContent = t.timeLabel;
    document.getElementById("lessonTopicLabel").textContent = t.subjectLabel;
    document.getElementById("lessonTeacherLabel").textContent = t.teacherLabel;
    document.getElementById("addLessonBtn").textContent = t.addLessonBtn;

    const daySelect = document.getElementById("lessonDayInput");
    if (daySelect) {
        daySelect.options[0].textContent = t.filterMon;
        daySelect.options[1].textContent = t.filterTue;
        daySelect.options[2].textContent = t.filterWed;
    }

    document.getElementById("assignmentsHeading").textContent = t.assignmentsHeading;
    document.getElementById("assignTitleLabel").textContent = t.assignTitleLabel;
    document.getElementById("assignDueLabel").textContent = t.assignDueLabel;
    document.getElementById("assignStatusLabel").textContent = t.assignStatusLabel;
    document.getElementById("createAssignBtn").textContent = t.createAssignBtn;

    const statusSelect = document.getElementById("assignStatusInput");
    if (statusSelect) {
        statusSelect.options[0].textContent = t.statusTodo;
        statusSelect.options[1].textContent = t.statusDoing;
        statusSelect.options[2].textContent = t.statusDone;
    }

    renderDayFilters(t);

    const lessons = loadLessons(t);
    const filteredLessons =
        activeDayFilter === "all"
            ? [...lessons]
            : lessons.filter((item) => item.day === activeDayFilter);

    filteredLessons.sort(
        (a, b) => (DAY_ORDER[a.day] || 99) - (DAY_ORDER[b.day] || 99) || a.time.localeCompare(b.time)
    );

    const scheduleList = document.getElementById("scheduleList");
    if (scheduleList) {
        if (filteredLessons.length === 0) {
            scheduleList.innerHTML = `<li class="empty-note">${t.emptySchedule}</li>`;
        } else {
            scheduleList.innerHTML = filteredLessons
                .map(
                    (lesson) => `
                    <li class="sa-item">
                        <div class="sa-item-main">
                            <span class="badge">${getDayLabel(lesson.day, t)} • ${escapeHTML(lesson.time)}</span>
                            <strong>${escapeHTML(lesson.topic)}</strong>
                            <span class="meta-muted">${escapeHTML(lesson.teacher)}</span>
                        </div>
                        <button type="button" class="mini-delete-btn" data-delete-lesson="${lesson.id}">${t.deleteBtn}</button>
                    </li>
                `
                )
                .join("");

            scheduleList.querySelectorAll("[data-delete-lesson]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const id = btn.getAttribute("data-delete-lesson");
                    const updated = loadLessons(t).filter((item) => item.id !== id);
                    saveLessons(updated);
                    renderScheduleAndAssignments();
                });
            });
        }
    }

    const assignments = loadAssignments(t);
    const assignmentsList = document.getElementById("assignmentsList");
    if (assignmentsList) {
        if (assignments.length === 0) {
            assignmentsList.innerHTML = `<li class="empty-note">${t.emptyAssignments}</li>`;
        } else {
            assignmentsList.innerHTML = assignments
                .map(
                    (item) => `
                    <li class="sa-item">
                        <div class="sa-item-main">
                            <strong>${escapeHTML(item.title)}</strong>
                            <span class="meta-muted">${escapeHTML(item.due || "—")}</span>
                        </div>
                        <div class="sa-item-controls">
                            <select class="status-select" data-status-id="${item.id}" aria-label="${t.assignStatusLabel}">
                                <option value="todo" ${item.status === "todo" ? "selected" : ""}>${t.statusTodo}</option>
                                <option value="doing" ${item.status === "doing" ? "selected" : ""}>${t.statusDoing}</option>
                                <option value="done" ${item.status === "done" ? "selected" : ""}>${t.statusDone}</option>
                            </select>
                            <button type="button" class="mini-delete-btn" data-delete-assign="${item.id}">${t.deleteBtn}</button>
                        </div>
                    </li>
                `
                )
                .join("");

            assignmentsList.querySelectorAll("[data-status-id]").forEach((select) => {
                select.addEventListener("change", () => {
                    const id = select.getAttribute("data-status-id");
                    const updated = loadAssignments(t).map((a) =>
                        a.id === id ? { ...a, status: select.value } : a
                    );
                    saveAssignments(updated);
                });
            });

            assignmentsList.querySelectorAll("[data-delete-assign]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const id = btn.getAttribute("data-delete-assign");
                    const updated = loadAssignments(t).filter((a) => a.id !== id);
                    saveAssignments(updated);
                    renderScheduleAndAssignments();
                });
            });
        }
    }
}

function initScheduleAndAssignments() {
    const t = SA_TEXT[getSaLang()] || SA_TEXT.kk;
    loadLessons(t);
    loadAssignments(t);

    const lessonForm = document.getElementById("addLessonForm");
    if (lessonForm) {
        lessonForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const currentT = SA_TEXT[getSaLang()] || SA_TEXT.kk;
            const day = document.getElementById("lessonDayInput").value;
            const time = document.getElementById("lessonTimeInput").value.trim() || "18:00";
            const topic = document.getElementById("lessonTopicInput").value.trim();
            const teacher = document.getElementById("lessonTeacherInput").value.trim() || "EduBridge";

            if (!topic) return;

            const current = loadLessons(currentT);
            current.push({
                id: `l-${Date.now()}`,
                day,
                time,
                topic,
                teacher
            });
            saveLessons(current);
            lessonForm.reset();
            renderScheduleAndAssignments();
        });
    }

    const assignForm = document.getElementById("addAssignmentForm");
    if (assignForm) {
        assignForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const currentT = SA_TEXT[getSaLang()] || SA_TEXT.kk;
            const title = document.getElementById("assignTitleInput").value.trim();
            const due = document.getElementById("assignDueInput").value;
            const status = document.getElementById("assignStatusInput").value;

            if (!title) return;

            const current = loadAssignments(currentT);
            current.unshift({
                id: `a-${Date.now()}`,
                title,
                due,
                status
            });
            saveAssignments(current);
            assignForm.reset();
            renderScheduleAndAssignments();
        });
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(renderScheduleAndAssignments, 0);
        });
    });

    renderScheduleAndAssignments();
}

document.addEventListener("DOMContentLoaded", initScheduleAndAssignments);