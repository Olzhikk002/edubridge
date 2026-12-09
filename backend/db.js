require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.PGHOST || "localhost",
    port: Number(process.env.PGPORT || 5432),
    database: process.env.PGDATABASE || "edubridge_db",
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD
});

module.exports = pool;
export const PROFILE_TEXT = {
    kk: {
        switchToPrivate: "Жеке сабаққа ауыстыру (private)",
        switchToGroup: "Көп оқушыға ауыстыру (group)",
        modeSaved: "Формат сақталды.",
        modeError: "Форматты өзгерту мүмкін болмады.",
        title: "Менің профилім",
        subtitle: "Деректер серверден (PostgreSQL) алынады.",
        email: "Email:",
        since: "Тіркелген күні:",
        subject: "Пән:",
        mode: "Сабақ беру форматы:",
        roleStudent: "Оқушы",
        roleTeacher: "Мұғалім",
        roleCenter: "Оқу орталығы",
        modeGroup: "Көп оқушы (group)",
        modePrivate: "Жеке сабақ (private)",
        subjectMath: "Математика",
        subjectEnglish: "Ағылшын тілі",
        subjectCode: "Бағдарламалау",
        loadError: "Профильді жүктеу мүмкін болмады."
    },
    ru: {
        title: "Мой профиль",
        subtitle: "Данные загружаются с сервера (PostgreSQL).",
        email: "Email:",
        since: "Дата регистрации:",
        subject: "Предмет:",
        mode: "Формат занятий:",
        roleStudent: "Ученик",
        roleTeacher: "Преподаватель",
        roleCenter: "Учебный центр",
        modeGroup: "Много учеников (group)",
        modePrivate: "Индивидуально (private)",
        subjectMath: "Математика",
        subjectEnglish: "Английский язык",
        subjectCode: "Программирование",
        loadError: "Не удалось загрузить профиль."
    },
    en: {
        title: "My Profile",
        subtitle: "Data is loaded from the server (PostgreSQL).",
        email: "Email:",
        since: "Registered:",
        subject: "Subject:",
        mode: "Teaching format:",
        roleStudent: "Student",
        roleTeacher: "Teacher",
        roleCenter: "Learning Center",
        modeGroup: "Multiple Students (group)",
        modePrivate: "Private Lesson (private)",
        subjectMath: "Math",
        subjectEnglish: "English",
        subjectCode: "Programming",
        loadError: "Could not load the profile."
    }
};
