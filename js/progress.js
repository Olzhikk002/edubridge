const DEMO_GRADES_KEY = "edubridge_demo_grades_v1";
const DEMO_ATTENDANCE_KEY = "edubridge_demo_attendance_v1";

const PROGRESS_TEXT = {
    kk: {
        sectionTitle: "Тесттер, Бағалар және Қатысу (Демо)",
        sectionSubtitle: "1-кезеңдегі браузерлік көрсетілім (демо-деректер мен LocalStorage). Деректер тек осы браузерде сақталады.",
        testHeading: "Демо-тест тапсыру",
        testDesc: "Нәтиже автоматты түрде төмендегі Бағалар тізіміне (LocalStorage) сақталады.",
        submitTestBtn: "Тестті аяқтап, бағаны сақтау",
        selectAnswerErr: "Әр сұраққа бір жауап таңдаңыз.",
        testResultPrefix: "Тест нәтижесі: ",
        gradesHeading: "Бағалар журналы (демо)",
        avgGradeLabel: "Орташа балл: ",
        attendanceHeading: "Қатысуды бақылау (демо)",
        attendanceRateLabel: "Қатысу көрсеткіші: ",
        attPresent: "Қатысты",
        attLate: "Кешікті",
        attAbsent: "Қатыспады",
        questions: [
            {
                id: "q1",
                prompt: "1. HTML5-те беттің тақырыбы мен мета-деректері қай тегтің ішінде орналасады?",
                options: ["<head>", "<footer>", "<nav>"],
                correctIndex: 0
            },
            {
                id: "q2",
                prompt: "2. Браузердегі LocalStorage деректерін жол түрінде сақтау үшін қай әдіс қолданылады?",
                options: ["Math.floor()", "JSON.stringify()", "alert()"],
                correctIndex: 1
            }
        ],
        defaultGrades: [
            { id: "g-1", subject: "Математика", title: "Алгебра бақылауы", score: "92 / 100", points: 92 },
            { id: "g-2", subject: "Ағылшын тілі", title: "Vocabulary Quiz", score: "85 / 100", points: 85 }
        ],
        defaultAttendance: [
            { id: "att-1", lesson: "Математика — 01.12", status: "present" },
            { id: "att-2", lesson: "Ағылшын тілі — 02.12", status: "late" },
            { id: "att-3", lesson: "Python — 03.12", status: "present" }
        ]
    },
    ru: {
        sectionTitle: "Тесты, Оценки и Посещаемость (Демо)",
        sectionSubtitle: "Браузерный просмотр Этапа 1 (демо-данные и LocalStorage). Данные хранятся только в этом браузере.",
        testHeading: "Пройти демо-тест",
        testDesc: "Результат автоматически сохраняется в список Оценок ниже (LocalStorage).",
        submitTestBtn: "Завершить тест и сохранить оценку",
        selectAnswerErr: "Выберите вариант ответа на каждый вопрос.",
        testResultPrefix: "Результат теста: ",
        gradesHeading: "Журнал оценок (демо)",
        avgGradeLabel: "Средний балл: ",
        attendanceHeading: "Учет посещаемости (демо)",
        attendanceRateLabel: "Посещаемость: ",
        attPresent: "Присутствовал",
        attLate: "Опоздал",
        attAbsent: "Отсутствовал",
        questions: [
            {
                id: "q1",
                prompt: "1. В каком теге HTML5 размещаются метаданные и заголовок страницы?",
                options: ["<head>", "<footer>", "<nav>"],
                correctIndex: 0
            },
            {
                id: "q2",
                prompt: "2. Какой метод превращает объект или массив в строку для LocalStorage?",
                options: ["Math.floor()", "JSON.stringify()", "alert()"],
                correctIndex: 1
            }
        ],
        defaultGrades: [
            { id: "g-1", subject: "Математика", title: "Контрольная по алгебре", score: "92 / 100", points: 92 },
            { id: "g-2", subject: "Английский язык", title: "Vocabulary Quiz", score: "85 / 100", points: 85 }
        ],
        defaultAttendance: [
            { id: "att-1", lesson: "Математика — 01.12", status: "present" },
            { id: "att-2", lesson: "Английский язык — 02.12", status: "late" },
            { id: "att-3", lesson: "Python — 03.12", status: "present" }
        ]
    },
    en: {
        sectionTitle: "Tests, Grades & Attendance (Demo)",
        sectionSubtitle: "Phase 1 browser preview (demo data and LocalStorage). Stored locally in this browser only.",
        testHeading: "Take a Demo Test",
        testDesc: "Your score is saved automatically into the Grades list below (LocalStorage).",
        submitTestBtn: "Submit Test & Save Grade",
        selectAnswerErr: "Please pick an answer for every question.",
        testResultPrefix: "Test score: ",
        gradesHeading: "Grades Log (demo)",
        avgGradeLabel: "Average score: ",
        attendanceHeading: "Attendance Tracker (demo)",
        attendanceRateLabel: "Attendance rate: ",
        attPresent: "Present",
        attLate: "Late",
        attAbsent: "Absent",
        questions: [
            {
                id: "q1",
                prompt: "1. In HTML5, which tag holds page metadata and the document title?",
                options: ["<head>", "<footer>", "<nav>"],
                correctIndex: 0
            },
            {
                id: "q2",
                prompt: "2. Which method serializes data into a string for LocalStorage?",
                options: ["Math.floor()", "JSON.stringify()", "alert()"],
                correctIndex: 1
            }
        ],
        defaultGrades: [
            { id: "g-1", subject: "Math", title: "Algebra Checkpoint", score: "92 / 100", points: 92 },
            { id: "g-2", subject: "English", title: "Vocabulary Quiz", score: "85 / 100", points: 85 }
        ],
        defaultAttendance: [
            { id: "att-1", lesson: "Math — Dec 01", status: "present" },
            { id: "att-2", lesson: "English — Dec 02", status: "late" },
            { id: "att-3", lesson: "Python — Dec 03", status: "present" }
        ]
    }
};

function getProgLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function loadGrades(t) {
    try {
        const raw = localStorage.getItem(DEMO_GRADES_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultGrades.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_GRADES_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveGrades(grades) {
    localStorage.setItem(DEMO_GRADES_KEY, JSON.stringify(grades));
}

function loadAttendance(t) {
    try {
        const raw = localStorage.getItem(DEMO_ATTENDANCE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        // Fallback to defaults
    }
    const seeded = t.defaultAttendance.map((item) => ({ ...item }));
    localStorage.setItem(DEMO_ATTENDANCE_KEY, JSON.stringify(seeded));
    return seeded;
}

function saveAttendance(records) {
    localStorage.setItem(DEMO_ATTENDANCE_KEY, JSON.stringify(records));
}

function renderTestQuestions(t) {
    const container = document.getElementById("demoTestQuestions");
    if (!container) return;

    container.innerHTML = t.questions
        .map(
            (q, qIdx) => `
            <fieldset class="question-box">
                <legend>${escapeHTML(q.prompt)}</legend>
                <div class="options-group">
                    ${q.options
                        .map(
                            (opt, optIdx) => `
                            <label class="option-label">
                                <input type="radio" name="test_q_${qIdx}" value="${optIdx}">
                                <span>${escapeHTML(opt)}</span>
                            </label>
                        `
                        )
                        .join("")}
                </div>
            </fieldset>
        `
        )
        .join("");
}

function renderGradesAndAttendance() {
    const lang = getProgLang();
    const t = PROGRESS_TEXT[lang] || PROGRESS_TEXT.kk;

    document.getElementById("progSectionTitle").textContent = t.sectionTitle;
    document.getElementById("progSectionSubtitle").textContent = t.sectionSubtitle;
    document.getElementById("testHeading").textContent = t.testHeading;
    document.getElementById("testDesc").textContent = t.testDesc;
    document.getElementById("submitTestBtn").textContent = t.submitTestBtn;
    document.getElementById("gradesHeading").textContent = t.gradesHeading;
    document.getElementById("attendanceHeading").textContent = t.attendanceHeading;

    renderTestQuestions(t);

    const grades = loadGrades(t);
    const gradesList = document.getElementById("gradesList");
    const avgEl = document.getElementById("avgGradeSummary");

    if (grades.length > 0) {
        const totalPts = grades.reduce((sum, item) => sum + Number(item.points || 0), 0);
        const avg = Math.round(totalPts / grades.length);
        if (avgEl) avgEl.textContent = `${t.avgGradeLabel}${avg} / 100`;
    } else if (avgEl) {
        avgEl.textContent = `${t.avgGradeLabel}—`;
    }

    if (gradesList) {
        gradesList.innerHTML = grades
            .map(
                (g) => `
                <li class="sa-item">
                    <div class="sa-item-main">
                        <span class="badge">${escapeHTML(g.subject)}</span>
                        <strong>${escapeHTML(g.title)}</strong>
                    </div>
                    <span class="price-tag">${escapeHTML(g.score)}</span>
                </li>
            `
            )
            .join("");
    }

    const records = loadAttendance(t);
    const attList = document.getElementById("attendanceList");
    const rateEl = document.getElementById("attendanceRateSummary");

    if (records.length > 0 && rateEl) {
        const presentOrLate = records.filter(
            (r) => r.status === "present" || r.status === "late"
        ).length;
        const rate = Math.round((presentOrLate / records.length) * 100);
        rateEl.textContent = `${t.attendanceRateLabel}${rate}%`;
    } else if (rateEl) {
        rateEl.textContent = `${t.attendanceRateLabel}—`;
    }

    if (attList) {
        attList.innerHTML = records
            .map(
                (rec) => `
                <li class="sa-item">
                    <div class="sa-item-main">
                        <strong>${escapeHTML(rec.lesson)}</strong>
                    </div>
                    <select class="status-select" data-att-id="${rec.id}" aria-label="${t.attendanceHeading}">
                        <option value="present" ${rec.status === "present" ? "selected" : ""}>${t.attPresent}</option>
                        <option value="late" ${rec.status === "late" ? "selected" : ""}>${t.attLate}</option>
                        <option value="absent" ${rec.status === "absent" ? "selected" : ""}>${t.attAbsent}</option>
                    </select>
                </li>
            `
            )
            .join("");

        attList.querySelectorAll("[data-att-id]").forEach((select) => {
            select.addEventListener("change", () => {
                const id = select.getAttribute("data-att-id");
                const updated = loadAttendance(t).map((item) =>
                    item.id === id ? { ...item, status: select.value } : item
                );
                saveAttendance(updated);
                renderGradesAndAttendance();
            });
        });
    }
}

function initProgressSection() {
    const t = PROGRESS_TEXT[getProgLang()] || PROGRESS_TEXT.kk;
    loadGrades(t);
    loadAttendance(t);

    const testForm = document.getElementById("demoTestForm");
    if (testForm) {
        testForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const currentLang = getProgLang();
            const currentT = PROGRESS_TEXT[currentLang] || PROGRESS_TEXT.kk;
            const feedbackEl = document.getElementById("testFeedback");

            let correctCount = 0;
            for (let i = 0; i < currentT.questions.length; i += 1) {
                const checked = document.querySelector(`input[name="test_q_${i}"]:checked`);
                if (!checked) {
                    if (feedbackEl) {
                        feedbackEl.textContent = currentT.selectAnswerErr;
                        feedbackEl.className = "auth-feedback error";
                    }
                    return;
                }
                if (Number(checked.value) === currentT.questions[i].correctIndex) {
                    correctCount += 1;
                }
            }

            const percent = Math.round((correctCount / currentT.questions.length) * 100);
            const currentGrades = loadGrades(currentT);
            currentGrades.unshift({
                id: `g-${Date.now()}`,
                subject: "Frontend Demo",
                title: `${currentT.testHeading} (${correctCount}/${currentT.questions.length})`,
                score: `${percent} / 100`,
                points: percent
            });
            saveGrades(currentGrades);

            if (feedbackEl) {
                feedbackEl.textContent = `${currentT.testResultPrefix}${percent} / 100`;
                feedbackEl.className = "auth-feedback success";
            }

            testForm.reset();
            renderGradesAndAttendance();
        });
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(renderGradesAndAttendance, 0);
        });
    });

    renderGradesAndAttendance();
}

document.addEventListener("DOMContentLoaded", initProgressSection);