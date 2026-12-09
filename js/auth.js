const API_BASE_URL = "/api";

const AUTH_TEXT = {
    kk: {
        errExists: "Бұл email-мен аккаунт бар. «Кіру» қойындысын қолданыңыз.",
        errWrongPass: "Email немесе құпия сөз қате.",
        sectionTitle: "Кіру және Тіркелу",
        sectionSubtitle: "Аккаунт пен мұғалімнің сабақ беру форматы ('group' / 'private') PostgreSQL дерекқорында сақталады.",
        tabLogin: "Кіру",
        tabRegister: "Тіркелу",
        roleLabel: "Рөлді таңдаңыз",
        roleStudent: "Оқушы",
        roleTeacher: "Мұғалім",
        roleCenter: "Оқу орталығы",
        teachingModeLabel: "Сабақ беру форматы",
        teachingModeGroup: "Көп оқушы (group)",
        teachingModePrivate: "Жеке сабақ (private)",
        subjectLabel: "Пән",
subjectMath: "Математика",
subjectEnglish: "Ағылшын тілі",
subjectCode: "Бағдарламалау",
        nameLabel: "Аты-жөні / Атауы",
        namePlaceholder: "Мысалы: Әлихан Нұрлан",
        emailLabel: "Электрондық пошта",
        emailPlaceholder: "user@edubridge.local",
        passwordLabel: "Құпия сөз",
        passwordPlaceholder: "Кемінде 4 таңба",
        loginBtn: "Аккаунтқа кіру",
        registerBtn: "Аккаунт құру",
        logoutBtn: "Шығу",
        securityNote: "Құпия сөздер серверде bcrypt арқылы хэштеледі, ал жеке форматтағы ('private') мұғалімдер бөтен қолданушыларға көрінбейді.",
        activeSessionTitle: "Белсенді сессия",
        rolePrefix: "Рөлі:",
        modePrefix: "Форматы:",
        emailPrefix: "Email:",
        errFillFields: "Барлық қажетті өрісті толтырыңыз.",
        errShortPass: "Құпия сөз кемінде 4 таңбадан тұруы керек.",
        errNotFound: "Мұндай аккаунт табылмады. Алдымен «Тіркелу» қойындысы арқылы тіркеліңіз.",
        errServer: "Серверге қосылу мүмкін болмады. Backend (`npm start`) қосулы тұрғанын тексеріңіз.",
        msgRegistered: "Аккаунт құрылды және кіру орындалды: ",
        msgLoggedIn: "Сессия ашылды: ",
        msgLoggedOut: "Сессия аяқталды."
    },
    ru: {
        errExists: "Аккаунт с таким email уже существует. Используйте вкладку «Вход».",
        errWrongPass: "Неверный email или пароль.",
        sectionTitle: "Вход и Регистрация",
        sectionSubtitle: "Аккаунт и формат занятий преподавателя ('group' / 'private') сохраняются в базе данных PostgreSQL.",
        tabLogin: "Вход",
        tabRegister: "Регистрация",
        roleLabel: "Выберите роль",
        roleStudent: "Ученик",
        roleTeacher: "Преподаватель",
        roleCenter: "Учебный центр",
        teachingModeLabel: "Формат занятий",
        teachingModeGroup: "Много учеников (group)",
        teachingModePrivate: "Индивидуально (private)",
        subjectLabel: "Предмет",
        subjectMath: "Математика",
        subjectEnglish: "Английский язык",
        nameLabel: "Имя / Название",
        namePlaceholder: "Например: Алихан Нурлан",
        emailLabel: "Электронная почта",
        emailPlaceholder: "user@edubridge.local",
        passwordLabel: "Пароль",
        passwordPlaceholder: "Минимум 4 символа",
        loginBtn: "Войти в аккаунт",
        registerBtn: "Создать аккаунт",
        logoutBtn: "Выйти",
        securityNote: "Пароли хэшируются на сервере через bcrypt, а преподаватели в режиме 'private' скрыты от посторонних пользователей.",
        activeSessionTitle: "Активная сессия",
        rolePrefix: "Роль:",
        modePrefix: "Формат:",
        emailPrefix: "Email:",
        errFillFields: "Заполните все обязательные поля.",
        errShortPass: "Пароль должен содержать минимум 4 символа.",
        errNotFound: "Такой аккаунт не найден. Сначала зарегистрируйтесь во вкладке «Регистрация».",
        errServer: "Не удалось подключиться к серверу. Проверьте, запущен ли backend (`npm start`).",
        msgRegistered: "Аккаунт создан, выполнен вход: ",
        msgLoggedIn: "Сессия открыта: ",
        msgLoggedOut: "Сессия завершена."
    },
    en: {
        errExists: "An account with this email already exists. Please use the 'Login' tab.",
        errWrongPass: "Invalid email or password.",
        sectionTitle: "Login & Registration",
        sectionSubtitle: "Accounts and teacher teaching modes ('group' / 'private') are stored in PostgreSQL.",
        tabLogin: "Login",
        tabRegister: "Register",
        roleLabel: "Select Role",
        roleStudent: "Student",
        roleTeacher: "Teacher",
        roleCenter: "Learning Center",
        teachingModeLabel: "Teaching Format",
        teachingModeGroup: "Multiple Students (group)",
        teachingModePrivate: "Private Lesson (private)",
        subjectLabel: "Subject",
        subjectMath: "Math",
        subjectEnglish: "English",
        subjectCode: "Programming",
        nameLabel: "Full Name / Center Name",
        namePlaceholder: "Example: Alikhan Nurlan",
        emailLabel: "Email Address",
        emailPlaceholder: "user@edubridge.local",
        passwordLabel: "Password",
        passwordPlaceholder: "At least 4 characters",
        loginBtn: "Sign In",
        registerBtn: "Create Account",
        logoutBtn: "Logout",
        securityNote: "Passwords are hashed with bcrypt on the server, and 'private' teachers are hidden from unauthorized users.",
        activeSessionTitle: "Active Session",
        rolePrefix: "Role:",
        modePrefix: "Format:",
        emailPrefix: "Email:",
        errFillFields: "Please fill in all required fields.",
        errShortPass: "Password must be at least 4 characters.",
        errNotFound: "Account not found. Please register first on the Register tab.",
        errServer: "Could not connect to server. Make sure backend (`npm start`) is running.",
        msgRegistered: "Account created and signed in: ",
        msgLoggedIn: "Session started: ",
        msgLoggedOut: "Session ended."
    }
};

let currentAuthMode = "login";

function getAuthLang() {
    return document.documentElement.lang || localStorage.getItem("edubridge_lang") || "kk";
}

function getRoleLabel(roleKey, lang) {
    const t = AUTH_TEXT[lang] || AUTH_TEXT.kk;
    if (roleKey === "teacher") return t.roleTeacher;
    if (roleKey === "center") return t.roleCenter;
    return t.roleStudent;
}

function getModeLabel(modeKey, lang) {
    const t = AUTH_TEXT[lang] || AUTH_TEXT.kk;
    return modeKey === "private" ? t.teachingModePrivate : t.teachingModeGroup;
}

function setAuthToken(token) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
}

function getDemoSession() {
    return getSession();
}

function setDemoSession(session, token = null) {
    if (session) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        if (token) {
            setAuthToken(token);
        }
    } else {
        localStorage.removeItem(SESSION_KEY);
        setAuthToken(null);
    }
    renderSessionBox();
    document.dispatchEvent(new CustomEvent("edubridge:session-change", { detail: session }));
}

function renderSessionBox() {
    const box = document.getElementById("demoSessionBox");
    if (!box) return;

    const lang = getAuthLang();
    const t = AUTH_TEXT[lang] || AUTH_TEXT.kk;
    const session = getDemoSession();

    if (!session) {
        box.innerHTML = "";
        box.classList.remove("visible");
        return;
    }

    const modeBadge = session.role === "teacher"
        ? `<span><strong>${t.modePrefix}</strong> ${getModeLabel(session.teachingMode || "group", lang)}</span>`
        : "";

    box.classList.add("visible");
    box.innerHTML = `
        <div class="session-header">
            <span class="badge">${t.activeSessionTitle}</span>
            <button type="button" id="demoLogoutBtn" class="secondary-btn">${t.logoutBtn}</button>
        </div>
        <p class="session-user"><strong>${escapeHTML(session.name)}</strong></p>
        <div class="session-meta">
            <span><strong>${t.rolePrefix}</strong> ${getRoleLabel(session.role, lang)}</span>
            ${modeBadge}
            <span><strong>${t.emailPrefix}</strong> ${escapeHTML(session.email)}</span>
        </div>
    `;

    const logoutBtn = document.getElementById("demoLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            setDemoSession(null);
            setAuthFeedback(t.msgLoggedOut, false);
        });
    }
}

function setAuthFeedback(message, isError) {
    const feedback = document.getElementById("authFeedback");
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = isError ? "auth-feedback error" : "auth-feedback success";
}

function syncAuthLabels() {
    const lang = getAuthLang();
    const t = AUTH_TEXT[lang] || AUTH_TEXT.kk;

    const titleEl = document.getElementById("authTitle");
    const subEl = document.getElementById("authSubtitle");
    const tabLogin = document.getElementById("tabLogin");
    const tabRegister = document.getElementById("tabRegister");
    const roleLabel = document.getElementById("authRoleLabel");
    const modeLabel = document.getElementById("authTeachingModeLabel");
        const subjectLabelEl = document.getElementById("authSubjectLabel");
    const nameLabel = document.getElementById("authNameLabel");
    const nameInput = document.getElementById("authName");
    const emailLabel = document.getElementById("authEmailLabel");
    const emailInput = document.getElementById("authEmail");
    const passLabel = document.getElementById("authPassLabel");
    const passInput = document.getElementById("authPassword");
    const submitBtn = document.getElementById("authSubmitBtn");
    const noteEl = document.getElementById("authSecurityNote");

    if (titleEl) titleEl.textContent = t.sectionTitle;
    if (subEl) subEl.textContent = t.sectionSubtitle;
    if (tabLogin) tabLogin.textContent = t.tabLogin;
    if (tabRegister) tabRegister.textContent = t.tabRegister;
    if (roleLabel) roleLabel.textContent = t.roleLabel;
    if (modeLabel) modeLabel.textContent = t.teachingModeLabel;
        if (subjectLabelEl) subjectLabelEl.textContent = t.subjectLabel;
    if (nameLabel) nameLabel.textContent = t.nameLabel;
    if (nameInput) nameInput.placeholder = t.namePlaceholder;
    if (emailLabel) emailLabel.textContent = t.emailLabel;
    if (emailInput) emailInput.placeholder = t.emailPlaceholder;
    if (passLabel) passLabel.textContent = t.passwordLabel;
    if (passInput) passInput.placeholder = t.passwordPlaceholder;
    if (submitBtn) submitBtn.textContent = currentAuthMode === "register" ? t.registerBtn : t.loginBtn;
    if (noteEl) noteEl.textContent = t.securityNote;

    const roleSelect = document.getElementById("authRole");
    if (roleSelect) {
        roleSelect.options[0].textContent = t.roleStudent;
        roleSelect.options[1].textContent = t.roleTeacher;
        roleSelect.options[2].textContent = t.roleCenter;
    }

    const modeSelect = document.getElementById("authTeachingMode");
    if (modeSelect) {
        modeSelect.options[0].textContent = t.teachingModeGroup;
        modeSelect.options[1].textContent = t.teachingModePrivate;
    }

        const subjectSelect = document.getElementById("authSubject");
    if (subjectSelect) {
        subjectSelect.options[0].textContent = t.subjectMath;
        subjectSelect.options[1].textContent = t.subjectEnglish;
        subjectSelect.options[2].textContent = t.subjectCode;
    } 
    const nameGroup = document.getElementById("nameFieldGroup");
    if (nameGroup) {
        nameGroup.style.display = currentAuthMode === "register" ? "grid" : "none";
    }

    const roleGroup = document.getElementById("roleFieldGroup");
    if (roleGroup) {
        roleGroup.style.display = currentAuthMode === "register" ? "grid" : "none";
    }

    const teachingModeGroup = document.getElementById("teachingModeFieldGroup");
    if (teachingModeGroup) {
        const showMode = currentAuthMode === "register" && roleSelect && roleSelect.value === "teacher";
        teachingModeGroup.style.display = showMode ? "grid" : "none";
    }
    const subjectGroup = document.getElementById("subjectFieldGroup");
    
    if (subjectGroup) {
        const showSubject = currentAuthMode === "register" && roleSelect && roleSelect.value === "teacher";
        subjectGroup.style.display = showSubject ? "grid" : "none";
    }
    
    if (tabLogin && tabRegister) {
        tabLogin.classList.toggle("active", currentAuthMode === "login");
        tabRegister.classList.toggle("active", currentAuthMode === "register");
    }

    renderSessionBox();
}

async function postAuthRequest(endpoint, payload) {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    let data = {};
    try {
        data = await res.json();
    } catch {
        data = {};
    }

    if (!res.ok) {
        const err = new Error(data.error || "API error");
        err.status = res.status;
        throw err;
    }

    return data;
}

function initAuthSection() {
    const tabLogin = document.getElementById("tabLogin");
    const tabRegister = document.getElementById("tabRegister");
    const roleSelect = document.getElementById("authRole");
    const form = document.getElementById("authForm");

    if (tabLogin) {
        tabLogin.addEventListener("click", () => {
            currentAuthMode = "login";
            setAuthFeedback("", false);
            syncAuthLabels();
        });
    }

    if (tabRegister) {
        tabRegister.addEventListener("click", () => {
            currentAuthMode = "register";
            setAuthFeedback("", false);
            syncAuthLabels();
        });
    }

    if (roleSelect) {
        roleSelect.addEventListener("change", () => {
            syncAuthLabels();
        });
    }

    if (form) {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const lang = getAuthLang();
            const t = AUTH_TEXT[lang] || AUTH_TEXT.kk;

            const role = document.getElementById("authRole").value;
            const modeSelect = document.getElementById("authTeachingMode");
            const teachingMode = role === "teacher" && modeSelect ? modeSelect.value : "group";
            const nameVal = document.getElementById("authName").value.trim();
            const emailVal = document.getElementById("authEmail").value.trim().toLowerCase();
            const passVal = document.getElementById("authPassword").value;

            if (!emailVal || !passVal || (currentAuthMode === "register" && !nameVal)) {
                setAuthFeedback(t.errFillFields, true);
                return;
            }

            if (passVal.length < 4) {
                setAuthFeedback(t.errShortPass, true);
                return;
            }

            try {
                if (currentAuthMode === "register") {
                    const data = await postAuthRequest("/auth/register", {
                        name: nameVal,
                        email: emailVal,
                        password: passVal,
                        role,
                        teachingMode
                    });

                    setDemoSession(data.user, data.token);
                    setAuthFeedback(`${t.msgRegistered}${data.user.name}`, false);
                    form.reset();
                    syncAuthLabels();
                    return;
                }

                const data = await postAuthRequest("/auth/login", {
                    email: emailVal,
                    password: passVal
                });

                setDemoSession(data.user, data.token);
                setAuthFeedback(`${t.msgLoggedIn}${data.user.name}`, false);
                form.reset();
                syncAuthLabels();
            } catch (err) {
                if (err instanceof TypeError) {
                    setAuthFeedback(t.errServer, true);
                    return;
                }
                if (err.status === 409) {
                    setAuthFeedback(t.errExists, true);
                } else if (err.status === 401) {
                    setAuthFeedback(t.errWrongPass, true);
                } else {
                    setAuthFeedback(err.message || t.errServer, true);
                }
            }
        });
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setTimeout(syncAuthLabels, 0);
        });
    });

    syncAuthLabels();
}

document.addEventListener("DOMContentLoaded", initAuthSection);