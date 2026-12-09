const STUDENT_TASKS_KEY = "edubridge_demo_student_tasks";

const DASHBOARD_TEXT = {
    kk: {
        sectionTitle: "Оқушы және Мұғалім панельдері (Демо)",
        sectionSubtitle: "1-кезеңдегі браузерлік көрсетілім (демо-деректер мен LocalStorage). Белсенді демо-рөлге қарай панель таңдалады.",
        tabStudent: "Оқушы панелі",
        tabTeacher: "Мұғалім панелі",
        roleCenter: "Оқу орталығы",
        activeRoleHint: "Белсенді демо-сессия рөлі: ",
        noSessionHint: "Демо-сессия жоқ — панельдерді алдын ала қарау режимі ашық.",
        studentKpiSchedule: "Апталық сабақ",
        studentKpiScheduleVal: "4 сабақ",
        studentKpiTasks: "Орындалған тапсырма",
        studentKpiGrades: "Орташа балл (демо)",
        studentKpiGradesVal: "4.8 / 5.0",
        studentKpiPoints: "Рейтинг ұпайы",
        studentKpiPointsVal: "340 pts",
        studentTasksTitle: "Үй тапсырмалары (демо-тізім)",
        addTaskPlaceholder: "Жаңа тапсырма атауы...",
        addTaskBtn: "Қосу",
        studentScheduleTitle: "Жуықтағы сабақ кестесі (демо)",
        sched1: "Математика — Дүйсенбі, 17:00 (Айгүл Серікқызы)",
        sched2: "Ағылшын тілі — Сейсенбі, 16:00 (Данияр Нұрланұлы)",
        sched3: "Python негіздері — Сәрсенбі, 18:00 (Әсел Маратқызы)",
        teacherKpiStudents: "Белсенді оқушылар",
        teacherKpiStudentsVal: "18 оқушы",
        teacherKpiLessons: "Осы аптадағы сабақ",
        teacherKpiLessonsVal: "12 сабақ",
        teacherKpiPending: "Тексерудегі жұмыс",
        teacherKpiPendingVal: "5 тапсырма",
        teacherKpiRating: "Орташа рейтинг",
        teacherKpiRatingVal: "4.9 ★",
        teacherRosterTitle: "Оқушылар үлгерімі (демо)",
        roster1: "Әлихан Нұрлан • Математика • Қатысу: 95% • Балл: 4.9",
        roster2: "Мадина Төлеген • Алгебра • Қатысу: 90% • Балл: 4.7",
        roster3: "Санжар Ербол • Дайындық тобы • Қатысу: 88% • Балл: 4.6",
        teacherPlannerTitle: "Сабақ жоспары (демо)",
        plan1: "Квадрат теңдеулер және параметр есептері — 45 мин практика",
        plan2: "ҰБТ нұсқасын талдау және жиі қателіктер — 60 мин талдау"
    },
    ru: {
        sectionTitle: "Панели ученика и преподавателя (Демо)",
        sectionSubtitle: "Браузерный просмотр Этапа 1 (демо-данные и LocalStorage). Панель подстраивается под активную демо-роль.",
        tabStudent: "Панель ученика",
        tabTeacher: "Панель преподавателя",
        roleCenter: "Учебный центр",
        activeRoleHint: "Активная демо-роль сессии: ",
        noSessionHint: "Нет активной демо-сессии — доступен режим предпросмотра.",
        studentKpiSchedule: "Занятий в неделю",
        studentKpiScheduleVal: "4 урока",
        studentKpiTasks: "Выполнено заданий",
        studentKpiGrades: "Средний балл (демо)",
        studentKpiGradesVal: "4.8 / 5.0",
        studentKpiPoints: "Баллы рейтинга",
        studentKpiPointsVal: "340 pts",
        studentTasksTitle: "Домашние задания (демо-список)",
        addTaskPlaceholder: "Название нового задания...",
        addTaskBtn: "Добавить",
        studentScheduleTitle: "Ближайшее расписание (демо)",
        sched1: "Математика — Понедельник, 17:00 (Айгуль Сериккызы)",
        sched2: "Английский язык — Вторник, 16:00 (Данияр Нурланулы)",
        sched3: "Основы Python — Среда, 18:00 (Асель Мараткызы)",
        teacherKpiStudents: "Активные ученики",
        teacherKpiStudentsVal: "18 учеников",
        teacherKpiLessons: "Уроков на неделе",
        teacherKpiLessonsVal: "12 уроков",
        teacherKpiPending: "На проверке",
        teacherKpiPendingVal: "5 работ",
        teacherKpiRating: "Средний рейтинг",
        teacherKpiRatingVal: "4.9 ★",
        teacherRosterTitle: "Успеваемость учеников (демо)",
        roster1: "Алихан Нурлан • Математика • Посещаемость: 95% • Балл: 4.9",
        roster2: "Мадина Толеген • Алгебра • Посещаемость: 90% • Балл: 4.7",
        roster3: "Санжар Ербол • Подготовка • Посещаемость: 88% • Балл: 4.6",
        teacherPlannerTitle: "План занятий (демо)",
        plan1: "Квадратные уравнения и задачи с параметром — 45 мин практики",
        plan2: "Разбор варианта экзамена и частых ошибок — 60 мин разбора"
    },
    en: {
        sectionTitle: "Student & Teacher Dashboards (Demo)",
        sectionSubtitle: "Phase 1 browser preview (demo data and LocalStorage). Switches automatically with your active demo role.",
        tabStudent: "Student Dashboard",
        tabTeacher: "Teacher Dashboard",
        roleCenter: "Learning Center",
        activeRoleHint: "Active demo session role: ",
        noSessionHint: "No active demo session — preview mode is open.",
        studentKpiSchedule: "Weekly Classes",
        studentKpiScheduleVal: "4 classes",
        studentKpiTasks: "Completed Tasks",
        studentKpiGrades: "Average Grade (demo)",
        studentKpiGradesVal: "4.8 / 5.0",
        studentKpiPoints: "Ranking Points",
        studentKpiPointsVal: "340 pts",
        studentTasksTitle: "Homework Tasks (demo list)",
        addTaskPlaceholder: "New task title...",
        addTaskBtn: "Add",
        studentScheduleTitle: "Upcoming Schedule (demo)",
        sched1: "Math — Monday, 17:00 (Aigul Serikkyzy)",
        sched2: "English — Tuesday, 16:00 (Daniyar Nurlanuly)",
        sched3: "Python Basics — Wednesday, 18:00 (Assel Maratkyzy)",
        teacherKpiStudents: "Active Students",
        teacherKpiStudentsVal: "18 students",
        teacherKpiLessons: "Weekly Lessons",
        teacherKpiLessonsVal: "12 lessons",
        teacherKpiPending: "Pending Review",
        teacherKpiPendingVal: "5 submissions",
        teacherKpiRating: "Average Rating",
        teacherKpiRatingVal: "4.9 ★",
        teacherRosterTitle: "Student Progress (demo)",
        roster1: "Alikhan Nurlan • Math • Attendance: 95% • Grade: 4.9",
        roster2: "Madina Tolegen • Algebra • Attendance: 90% • Grade: 4.7",
        roster3: "Sanjar Yerbol • Exam Prep • Attendance: 88% • Grade: 4.6",
        teacherPlannerTitle: "Lesson Plan (demo)",
        plan1: "Quadratic equations & parameters — 45 min hands-on practice",
        plan2: "Practice test walkthrough & common pitfalls — 60 min review"
    }
};

const DEFAULT_STUDENT_TASKS = [
    {
        id: "task-1",
        done: true,
        text: {
            kk: "Алгебра: №12–№18 теңсіздіктерді шығару",
            ru: "Алгебра: решить неравенства №12–№18",
            en: "Algebra: solve inequalities #12–#18"
        }
    },
    {
        id: "task-2",
        done: false,
        text: {
            kk: "Ағылшын тілі: 25 жаңа сөзді қайталау",
            ru: "Английский язык: повторить 25 новых слов",
            en: "English: review 25 vocabulary words"
        }
    },
    {
        id: "task-3",
        done: false,
        text: {
            kk: "Python: функциялар бойынша шағын есеп",
            ru: "Python: небольшая задача на функции",
            en: "Python: short exercise on functions"
        }
    }
];

let activeDashboardTab = "student";

function getDashLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function getCurrentSessionSafe() {
    return getSession();
}

function loadStudentTasks() {
    try {
        const raw = localStorage.getItem(STUDENT_TASKS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch {
        // Fallback to default demo tasks
    }
    return DEFAULT_STUDENT_TASKS.map((item) => ({ ...item, text: { ...item.text } }));
}

function saveStudentTasks(tasks) {
    localStorage.setItem(STUDENT_TASKS_KEY, JSON.stringify(tasks));
}

function getTaskText(task, lang) {
    if (typeof task.text === "string") return task.text;
    return task.text[lang] || task.text.kk || "";
}

function renderStudentTasks() {
    const listEl = document.getElementById("studentTasksList");
    const kpiEl = document.getElementById("studentKpiTasksVal");
    const lang = getDashLang();
    const tasks = loadStudentTasks();

    const completedCount = tasks.filter((t) => t.done).length;
    if (kpiEl) {
        kpiEl.textContent = `${completedCount} / ${tasks.length}`;
    }

    if (!listEl) return;

    listEl.innerHTML = tasks
        .map(
            (task) => `
            <li class="task-item ${task.done ? "completed" : ""}">
                <label class="task-label">
                    <input type="checkbox" data-task-id="${task.id}" ${task.done ? "checked" : ""}>
                    <span>${escapeHTML(getTaskText(task, lang))}</span>
                </label>
            </li>
        `
        )
        .join("");

    listEl.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            const id = checkbox.getAttribute("data-task-id");
            const updated = loadStudentTasks().map((item) =>
                item.id === id ? { ...item, done: checkbox.checked } : item
            );
            saveStudentTasks(updated);
            renderStudentTasks();
        });
    });
}

function renderDashboardContent() {
    const lang = getDashLang();
    const t = DASHBOARD_TEXT[lang] || DASHBOARD_TEXT.kk;
    const session = getCurrentSessionSafe();

    document.getElementById("dashSectionTitle").textContent = t.sectionTitle;
    document.getElementById("dashSectionSubtitle").textContent = t.sectionSubtitle;
    document.getElementById("dashTabStudent").textContent = t.tabStudent;
    document.getElementById("dashTabTeacher").textContent = t.tabTeacher;

    const hintEl = document.getElementById("dashRoleHint");
    if (hintEl) {
        if (session) {
            const roleName =
                session.role === "teacher"
                    ? t.tabTeacher
                    : session.role === "center"
                    ? t.roleCenter
                    : t.tabStudent;
            hintEl.textContent = `${t.activeRoleHint}${session.name} (${roleName})`;
        } else {
            hintEl.textContent = t.noSessionHint;
        }
    }

    document.getElementById("dashTabStudent").classList.toggle("active", activeDashboardTab === "student");
    document.getElementById("dashTabTeacher").classList.toggle("active", activeDashboardTab === "teacher");

    const studentPanel = document.getElementById("studentDashboardPanel");
    const teacherPanel = document.getElementById("teacherDashboardPanel");

    studentPanel.hidden = activeDashboardTab !== "student";
    teacherPanel.hidden = activeDashboardTab !== "teacher";

    if (activeDashboardTab === "student") {
        document.getElementById("studentKpiScheduleLabel").textContent = t.studentKpiSchedule;
        document.getElementById("studentKpiScheduleVal").textContent = t.studentKpiScheduleVal;
        document.getElementById("studentKpiTasksLabel").textContent = t.studentKpiTasks;
        document.getElementById("studentKpiGradesLabel").textContent = t.studentKpiGrades;
        document.getElementById("studentKpiGradesVal").textContent = t.studentKpiGradesVal;
        document.getElementById("studentKpiPointsLabel").textContent = t.studentKpiPoints;
        document.getElementById("studentKpiPointsVal").textContent = t.studentKpiPointsVal;

        document.getElementById("studentTasksTitle").textContent = t.studentTasksTitle;
        document.getElementById("newTaskInput").placeholder = t.addTaskPlaceholder;
        document.getElementById("addTaskBtn").textContent = t.addTaskBtn;

        document.getElementById("studentScheduleTitle").textContent = t.studentScheduleTitle;
        document.getElementById("schedItem1").textContent = t.sched1;
        document.getElementById("schedItem2").textContent = t.sched2;
        document.getElementById("schedItem3").textContent = t.sched3;

        renderStudentTasks();
    } else {
        document.getElementById("teacherKpiStudentsLabel").textContent = t.teacherKpiStudents;
        document.getElementById("teacherKpiStudentsVal").textContent = t.teacherKpiStudentsVal;
        document.getElementById("teacherKpiLessonsLabel").textContent = t.teacherKpiLessons;
        document.getElementById("teacherKpiLessonsVal").textContent = t.teacherKpiLessonsVal;
        document.getElementById("teacherKpiPendingLabel").textContent = t.teacherKpiPending;
        document.getElementById("teacherKpiPendingVal").textContent = t.teacherKpiPendingVal;
        document.getElementById("teacherKpiRatingLabel").textContent = t.teacherKpiRating;
        document.getElementById("teacherKpiRatingVal").textContent = t.teacherKpiRatingVal;

        document.getElementById("teacherRosterTitle").textContent = t.teacherRosterTitle;
        document.getElementById("rosterItem1").textContent = t.roster1;
        document.getElementById("rosterItem2").textContent = t.roster2;
        document.getElementById("rosterItem3").textContent = t.roster3;

        document.getElementById("teacherPlannerTitle").textContent = t.teacherPlannerTitle;
        document.getElementById("planItem1").textContent = t.plan1;
        document.getElementById("planItem2").textContent = t.plan2;
    }
}

function initDashboards() {
    const studentTab = document.getElementById("dashTabStudent");
    const teacherTab = document.getElementById("dashTabTeacher");
    const addTaskForm = document.getElementById("addTaskForm");

    const initialSession = getCurrentSessionSafe();
    if (initialSession && initialSession.role === "teacher") {
        activeDashboardTab = "teacher";
    }

    if (studentTab) {
        studentTab.addEventListener("click", () => {
            activeDashboardTab = "student";
            renderDashboardContent();
        });
    }

    if (teacherTab) {
        teacherTab.addEventListener("click", () => {
            activeDashboardTab = "teacher";
            renderDashboardContent();
        });
    }

    if (addTaskForm) {
        addTaskForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const input = document.getElementById("newTaskInput");
            const val = input.value.trim();
            if (!val) return;

            const currentTasks = loadStudentTasks();
            currentTasks.push({
                id: `task-${Date.now()}`,
                done: false,
                text: val
            });
            saveStudentTasks(currentTasks);
            input.value = "";
            renderStudentTasks();
        });
    }

    document.addEventListener("edubridge:session-change", (event) => {
        const session = event.detail;
        if (session && session.role === "teacher") {
            activeDashboardTab = "teacher";
        } else if (session && session.role === "student") {
            activeDashboardTab = "student";
        }
        renderDashboardContent();
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(renderDashboardContent, 0);
        });
    });

    renderDashboardContent();
}

document.addEventListener("DOMContentLoaded", initDashboards);