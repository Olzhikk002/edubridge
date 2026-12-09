const PROFILE_TEXT = {
    kk: {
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
        loadError: "Профильді жүктеу мүмкін болмады.",
        switchToPrivate: "Жеке сабаққа ауыстыру (private)",
        switchToGroup: "Көп оқушыға ауыстыру (group)",
        modeSaved: "Формат сақталды.",
        modeError: "Форматты өзгерту мүмкін болмады."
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
        loadError: "Не удалось загрузить профиль.",
        switchToPrivate: "Переключиться на индивидуальные занятия (private)",
        switchToGroup: "Переключиться на групповые занятия (group)",
        modeSaved: "Формат сохранен.",
        modeError: "Не удалось изменить формат."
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
        loadError: "Could not load the profile.",
        switchToPrivate: "Switch to Private Lessons (private)",
        switchToGroup: "Switch to Group Lessons (group)",
        modeSaved: "Format saved.",
        modeError: "Could not change the format."
    }
};

let profileData = null;

function getProfileLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function profileRoleLabel(role, t) {
    if (role === "teacher") return t.roleTeacher;
    if (role === "center") return t.roleCenter;
    return t.roleStudent;
}

function profileSubjectLabel(subject, t) {
    if (subject === "math") return t.subjectMath;
    if (subject === "english") return t.subjectEnglish;
    return t.subjectCode;
}

function formatProfileDate(value, lang) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    const locale = lang === "ru" ? "ru-RU" : lang === "en" ? "en-GB" : "kk-KZ";
    return date.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });
}

function renderProfile() {
    const section = document.getElementById("profile");
    const navLink = document.getElementById("navProfileLink");
    if (!section) return;

    const lang = getProfileLang();
    const t = PROFILE_TEXT[lang] || PROFILE_TEXT.kk;

    if (!profileData) {
        section.hidden = true;
        if (navLink) navLink.hidden = true;
        return;
    }

    section.hidden = false;
    if (navLink) navLink.hidden = false;

    const user = profileData;
    const isTeacher = user.role === "teacher";

    document.getElementById("profileTitle").textContent = t.title;
    document.getElementById("profileSubtitle").textContent = t.subtitle;
    document.getElementById("profileAvatar").textContent = (user.name || "?").trim().charAt(0).toUpperCase();
    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileRoleBadge").textContent = profileRoleLabel(user.role, t);

    document.getElementById("profileEmailLabel").textContent = t.email;
    document.getElementById("profileEmailValue").textContent = user.email;
    document.getElementById("profileSinceLabel").textContent = t.since;
    document.getElementById("profileSinceValue").textContent = formatProfileDate(user.createdAt, lang);

    document.getElementById("profileTeacherRow1").hidden = !isTeacher;
    document.getElementById("profileTeacherRow2").hidden = !isTeacher;
    document.getElementById("profileModeActions").hidden = !isTeacher;

    if (isTeacher) {
        document.getElementById("profileSubjectLabel").textContent = t.subject;
        document.getElementById("profileSubjectValue").textContent = profileSubjectLabel(user.subject, t);
        document.getElementById("profileModeLabel").textContent = t.mode;
        document.getElementById("profileModeValue").textContent =
            user.teachingMode === "private" ? t.modePrivate : t.modeGroup;

        const modeBtn = document.getElementById("profileModeBtn");
        if (modeBtn) {
            modeBtn.textContent =
                user.teachingMode === "private" ? t.switchToGroup : t.switchToPrivate;
        }
    }
}

async function loadProfile() {
    const lang = getProfileLang();
    const t = PROFILE_TEXT[lang] || PROFILE_TEXT.kk;

    if (!getAuthToken()) {
        profileData = null;
        renderProfile();
        return;
    }

    try {
        const res = await fetch("/api/me", { headers: authHeaders() });
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.error || t.loadError);
        }

        profileData = data.user;
    } catch (err) {
        profileData = null;
        console.error("Profile error:", err);
    }

    renderProfile();
}

async function toggleTeachingMode() {
    if (!profileData || profileData.role !== "teacher") return;

    const t = PROFILE_TEXT[getProfileLang()] || PROFILE_TEXT.kk;
    const statusEl = document.getElementById("profileStatus");
    const nextMode = profileData.teachingMode === "private" ? "group" : "private";

    try {
        const res = await fetch("/api/teachers/me/mode", {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...authHeaders() },
            body: JSON.stringify({ teachingMode: nextMode })
        });

        if (!res.ok) {
            throw new Error("mode update failed");
        }

        profileData.teachingMode = nextMode;
        renderProfile();

        const session = getSession();
        if (session) {
            localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, teachingMode: nextMode }));
        }
        document.dispatchEvent(new CustomEvent("edubridge:session-change", { detail: getSession() }));

        statusEl.textContent = t.modeSaved;
        statusEl.className = "auth-feedback success";
    } catch (err) {
        statusEl.textContent = t.modeError;
        statusEl.className = "auth-feedback error";
    }
}

function initProfile() {
    document.addEventListener("edubridge:session-change", loadProfile);

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(renderProfile, 0);
        });
    });

    const modeBtn = document.getElementById("profileModeBtn");
    if (modeBtn) {
        modeBtn.addEventListener("click", toggleTeachingMode);
    }

    loadProfile();
}

document.addEventListener("DOMContentLoaded", initProfile);