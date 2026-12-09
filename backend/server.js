require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const pool = require("./db");
const jwt = require("jsonwebtoken");

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET .env файлында жоқ");
}

function signToken(user) {
    return jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
}

// Токен болса — оқиды, болмаса — қонақ ретінде өткізеді
function optionalAuth(req, res, next) {
    const header = req.headers.authorization || "";
    if (header.startsWith("Bearer ")) {
        try {
            req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET);
        } catch {
            // жарамсыз немесе мерзімі өткен токен
        }
    }
    next();
}

// Токен міндетті
function requireAuth(req, res, next) {
    optionalAuth(req, res, () => {
        if (!req.user) {
            return res.status(401).json({ error: "Авторизация қажет." });
        }
        next();
    });
}

const app = express();
app.use(cors());
app.use(express.json());
const path = require("path");
app.use(express.static(path.join(__dirname, "..")));

// Сервер күйін тексеру
app.get("/api/health", (req, res) => {
    res.json({ ok: true, message: "EduBridge backend is running" });
});

// Тіркелу (мұғалім үшін teachingMode: 'group' | 'private')
app.post("/api/auth/register", async (req, res) => {
    const { name, email, password, role, teachingMode, subject } = req.body;

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !role
    ) {
        return res.status(400).json({ error: "Барлық қажетті өрісті толтырыңыз." });
    }
    if (!["student", "teacher", "center"].includes(role)) {
        return res.status(400).json({ error: "Қате рөл." });
    }
    if (password.length < 4) {
        return res.status(400).json({ error: "Құпия сөз кемінде 4 таңба болуы керек." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 10);
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const userRes = await client.query(
            `INSERT INTO users (name, email, password_hash, role)
             VALUES ($1, $2, $3, $4)
             RETURNING id, name, email, role`,
            [name.trim(), normalizedEmail, passwordHash, role]
        );
        const user = userRes.rows[0];

        let finalMode = null;
        if (role === "teacher") {
            finalMode = teachingMode === "private" ? "private" : "group";
            const finalSubject = ["math", "english", "code"].includes(subject) ? subject : "code";
            await client.query(
                `INSERT INTO teacher_profiles (user_id, teaching_mode, subject)
                 VALUES ($1, $2, $3)`,
                [user.id, finalMode, finalSubject]
            );
        }

        await client.query("COMMIT");

        return res.status(201).json({
            token: signToken(user),
            user: { ...user, teachingMode: finalMode }
        });
    } catch (err) {
        await client.query("ROLLBACK");
        if (err.code === "23505") {
            return res.status(409).json({ error: "Бұл email-мен аккаунт бар." });
        }
        console.error(err);
        return res.status(500).json({ error: "Сервер қатесі." });
    } finally {
        client.release();
    }
});

// Кіру (login)
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email және құпия сөзді енгізіңіз." });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const userRes = await pool.query(
            `SELECT id, name, email, password_hash, role FROM users WHERE email = $1`,
            [normalizedEmail]
        );

        if (userRes.rows.length === 0) {
            return res.status(401).json({ error: "Email немесе құпия сөз қате." });
        }

        const user = userRes.rows[0];
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) {
            return res.status(401).json({ error: "Email немесе құпия сөз қате." });
        }

        let teachingMode = null;
        if (user.role === "teacher") {
            const profRes = await pool.query(
                `SELECT teaching_mode FROM teacher_profiles WHERE user_id = $1`,
                [user.id]
            );
            teachingMode = profRes.rows[0]?.teaching_mode || "group";
        }

        return res.json({
            token: signToken(user),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                teachingMode
            }
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Кіру кезінде сервер қатесі шықты." });
    }
});

// Мұғалімдер каталогы ('private' мұғалімдерді бөтендерге көрсетпеу)
app.get("/api/teachers", optionalAuth, async (req, res) => {
    try {
        const currentUserId = req.user ? req.user.id : null;
         const currentRole = req.user ? req.user.role : null;

        const result = await pool.query(
            `
            SELECT
                tp.id,
                tp.user_id,
                u.name,
                tp.subject,
                tp.teaching_mode,
                tp.rating
            FROM teacher_profiles tp
            JOIN users u ON u.id = tp.user_id
            WHERE
                tp.teaching_mode = 'group'
                OR (
                    $1::int IS NOT NULL
                    AND (
                        ($2::text = 'teacher' AND tp.user_id = $1::int)
                        OR EXISTS (
                            SELECT 1 FROM teacher_student_access tsa
                            WHERE tsa.teacher_id = tp.id AND tsa.student_user_id = $1::int
                        )
                    )
                )
            ORDER BY tp.id ASC
            `,
            [currentUserId, currentRole]
        );

        return res.json({ teachers: result.rows });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Каталогты жүктеу қатесі." });
    }
});

// Мұғалімнің сабақ беру режимін ('group' / 'private') өзгерту
app.patch("/api/teachers/me/mode", requireAuth, async (req, res) => {
    try {
        const targetUserId = req.user.id;
        const { teachingMode } = req.body;

        if (!["group", "private"].includes(teachingMode)) {
            return res.status(400).json({ error: "Рұқсат етілген режим: 'group' немесе 'private'." });
        }

        const checkUser = await pool.query(
            `SELECT role FROM users WHERE id = $1`,
            [Number(targetUserId)]
        );
        if (checkUser.rows.length === 0 || checkUser.rows[0].role !== "teacher") {
            return res.status(403).json({ error: "Тек мұғалімдерге рұқсат етілген." });
        }

        const updated = await pool.query(
            `UPDATE teacher_profiles
             SET teaching_mode = $1
             WHERE user_id = $2
             RETURNING id, user_id, teaching_mode`,
            [teachingMode, Number(targetUserId)]
        );

        return res.json({ profile: updated.rows[0] });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Режимді өзгерту қатесі." });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
