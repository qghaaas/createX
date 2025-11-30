const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const PORT = process.env.PORT || 3010;

const app = express();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '1234',
    port: 5432,
    options: '-c search_path=createx'
});

app.use(cors());
app.use(express.json());

app.get('/courses', async (req, res) => {
    try {
        const query = `
            SELECT
                cc.id AS course_id,
                cc.photo_url AS course_card_photo,

                i.id AS instructor_id,
                i.name AS instructor_name,
                i.profession AS instructor_profession,
                i.title AS instructor_course_title,
                i.job_title AS instructor_job_title,
                i.photo_url AS instructor_photo_url,
                i.rating AS instructor_rating,

                cd.start_date,
                cd.end_date,
                cd.duration_text,
                cd.lessons_count,
                cd.price_per_month
            FROM course_cards cc
            JOIN instructors i ON cc.instructor_id = i.id
            LEFT JOIN course_details cd ON cd.course_id = cc.id
            ORDER BY cc.id ASC;
        `;

        const result = await pool.query(query);
        res.json(result.rows);

    } catch (error) {
        console.error('Error in GET /courses:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.get('/courses/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const courseQuery = `
            SELECT
                cc.id AS course_id,
                cc.photo_url AS course_card_photo,

                i.id AS instructor_id,
                i.name AS instructor_name,
                i.profession AS instructor_profession,
                i.title AS instructor_course_title,
                i.job_title AS instructor_job_title,
                i.photo_url AS instructor_photo_url,
                i.rating AS instructor_rating,
                i.courses_count,
                i.students_count,
                i.description AS instructor_description,

                cd.start_date,
                cd.end_date,
                cd.duration_text,
                cd.lessons_count,
                cd.price_per_month,
                cd.description AS course_description,
                cd.instructors_details_url AS details_photo_url
            FROM course_cards cc
            JOIN instructors i ON cc.instructor_id = i.id
            LEFT JOIN course_details cd ON cd.course_id = cc.id
            WHERE cc.id = $1
        `;

        const learnQuery = `
            SELECT item_text
            FROM what_you_will_learn
            WHERE course_id = $1
            ORDER BY id ASC
        `;

        const course = await pool.query(courseQuery, [id]);

        if (course.rows.length === 0) {
            return res.status(404).json({ message: "Course not found" });
        }

        const learn = await pool.query(learnQuery, [id]);

        res.json({
            ...course.rows[0],
            what_you_will_learn: learn.rows
        });

    } catch (error) {
        console.error('Error in GET /courses/:id:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.get("/api/lectures", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM lectures ORDER BY id");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});


app.get("/api/cards", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT id, photo_url, team_name, job_title
            FROM meet_team
            ORDER BY id DESC
        `)
        res.json(result.rows)
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: "Server error" })
    }
})

app.get("/api/reviews", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT id, avatar_url, reviewer_name, review_text, position, course
            FROM reviews
            ORDER BY created_at DESC
        `);

        res.json(result.rows);
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server starting on port ${PORT}`);
});