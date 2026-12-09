const STORAGE_KEY = "edubridge_lang";

const TRANSLATIONS = {
    kk: {
        teachersTitle: "Мұғалімдер каталогы",
teachersSubtitle: "Тәжірибелі оқытушылардың алдын ала көрсетілімі (демо-деректер).",
centersTitle: "Оқу орталықтары",
centersSubtitle: "Курстар мен топтық сабақтар өткізетін орталықтар (демо-деректер).",
formatHybrid: "Онлайн & Офлайн",
formatOnline: "Онлайн формат",
center1City: "Алматы",
center1Desc: "Жоғары сынып оқушыларына арналған бейіндік пәндер мен дайындық курстары.",
center1Courses: "14 курс",
center1Groups: "Шағын топтар",
center2City: "Астана / Онлайн",
center2Desc: "Математика, логика және цифрлық дағдылар бойынша құрылымдалған бағдарламалар.",
center2Courses: "9 курс",
center2Groups: "Апталық кесте",
        title: "EduBridge — Білім беру платформасы",
        navHome: "Басты бет",
        navProfile: "Профиль", 
        navTeachers: "Мұғалімдер",
        navCenters: "Оқу орталықтары",
        navAuth: "Кіру / Тіркелу",
        heroTitle: "Білім алу мен оқытудың заманауи көпірі",
        heroDesc: "Үздік мұғалімдерді табыңыз, сабақ кестесін бақылаңыз, тапсырмаларды орындап, білім деңгейіңізді арттырыңыз.",
        findTeacher: "Мұғалім табу",
        joinPlatform: "Платформаға қосылу",
        featuresTitle: "Платформа мүмкіндіктері",
        featureStudent: "Оқушыларға:",
        featureStudentDesc: "Сабақ кестесі, үй тапсырмалары, тесттер, бағалар және рейтинг.",
        featureTeacher: "Мұғалімдерге:",
        featureTeacherDesc: "Жеке профиль, сабақ жоспарлау, оқушылар үлгерімін бақылау.",
        featureCenter: "Оқу орталықтарына:",
        featureCenterDesc: "Курстар мен мұғалімдерді бірыңғай жүйеде басқару.",
        footer: "© 2026 EduBridge. Барлық құқықтар қорғалған. (1-кезең: Frontend Demo — LocalStorage)"
    },
    ru: {
        teachersTitle: "Каталог преподавателей",
        teachersSubtitle: "Представление опытных преподавателей (демо-данные).",
        centersTitle: "Учебные центры",
        centersSubtitle: "Центры, где проводятся курсы и групповые занятия (демо-данные).",
        formatHybrid: "Онлайн и офлайн",
        formatOnline: "Онлайн формат",
        center1City: "Алматы",
        center1Desc: "Предметы и курсы для старших классов.",
        center1Courses: "14 курсов",
        center1Groups: "Малые группы",
        center2City: "Астана / Онлайн",
        center2Desc: "Структурированные программы по математике, логике и цифровым навыкам.",
        center2Courses: "9 курсов",
        center2Groups: "Недельное расписание",
        title: "EduBridge — Образовательная платформа",
        navHome: "Главная",
        navProfile: "Профиль",
        navTeachers: "Преподаватели",
        navCenters: "Учебные центры",
        navAuth: "Вход / Регистрация",
        heroTitle: "Современный мост между обучением и преподаванием",
        heroDesc: "Находите лучших преподавателей, следите за расписанием занятий, выполняйте задания и повышайте уровень знаний.",
        findTeacher: "Найти преподавателя",
        joinPlatform: "Присоединиться к платформе",
        featuresTitle: "Возможности платформы",
        featureStudent: "Ученикам:",
        featureStudentDesc: "Расписание занятий, домашние задания, тесты, оценки и рейтинг.",
        featureTeacher: "Преподавателям:",
        featureTeacherDesc: "Личный профиль, планирование уроков, контроль успеваемости.",
        featureCenter: "Учебным центрам:",
        featureCenterDesc: "Управление курсами и преподавателями в единой системе.",
        footer: "© 2026 EduBridge. Все права защищены. (Этап 1: Frontend Demo — LocalStorage)"
    },
    en: {
        teachersTitle: "Teachers Catalog",
        teachersSubtitle: "Presentation of experienced teachers (demo data).",
        centersTitle: "Learning Centers",
        centersSubtitle: "Centers where courses and group classes are held (demo data).",
        formatHybrid: "Online & Offline",
        formatOnline: "Online Format",
        center1City: "Almaty",
        center1Desc: "Subjects and courses for senior classes.",
        center1Courses: "14 courses",
        center1Groups: "Small groups",
        center2City: "Astana / Online",
        center2Desc: "Structured programs in mathematics, logic, and digital skills.",
        center2Courses: "9 courses",
        center2Groups: "Weekly schedule",
        title: "EduBridge — Learning & Teaching Platform",
        navHome: "Home",
        navProfile: "Profile",
        navTeachers: "Teachers",
        navCenters: "Learning Centers",
        navAuth: "Login / Register",
        heroTitle: "A Modern Bridge for Learning and Teaching",
        heroDesc: "Find great teachers, track class schedules, complete assignments, and grow your skills.",
        findTeacher: "Find a Teacher",
        joinPlatform: "Join the Platform",
        featuresTitle: "Platform Features",
        featureStudent: "For Students:",
        featureStudentDesc: "Class schedule, homework, tests, grades, and points ranking.",
        featureTeacher: "For Teachers:",
        featureTeacherDesc: "Personal profile, lesson planning, and student progress tracking.",
        featureCenter: "For Learning Centers:",
        featureCenterDesc: "Manage courses and teachers in one unified workspace.",
        footer: "© 2026 EduBridge. All rights reserved. (Phase 1: Frontend Demo — LocalStorage)"
    }
};

function getSavedLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) {
        return saved;
    }
    return "kk";
}

function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.kk;

    document.documentElement.lang = lang;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        const isActive = btn.getAttribute("data-lang") === lang;
        btn.classList.toggle("active-lang", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
    });

    localStorage.setItem(STORAGE_KEY, lang);
}

function initI18n() {
    const currentLang = getSavedLanguage();
    applyLanguage(currentLang);

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const selectedLang = btn.getAttribute("data-lang");
            applyLanguage(selectedLang);
        });
    });
}

document.addEventListener("DOMContentLoaded", initI18n);