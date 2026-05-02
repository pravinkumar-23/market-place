const express = require('express');
const router = express.Router();
const db = require('../db');


// 📝 SIGNUP (ALL USERS → role = user)
router.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).send({ message: "All fields required" });
    }

    // check existing user
    db.query('SELECT * FROM users WHERE email=?', [email], (err, result) => {
        if (err) return res.status(500).send(err);

        if (result.length > 0) {
            return res.status(400).send({ message: "Email already exists" });
        }

        // insert as USER only
        db.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, password, 'user'],
            (err) => {
                if (err) return res.status(500).send(err);

                res.send({ message: "User registered successfully" });
            }
        );
    });
});


// 🔐 LOGIN
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.query(
        'SELECT * FROM users WHERE email=? AND password=?',
        [email, password],
        (err, result) => {
            if (err) return res.status(500).send(err);

            if (result.length === 0) {
                return res.status(400).send({ message: "Invalid email or password" });
            }

            const user = result[0];

            // 🔥 send role also
            res.send({
                message: "Login successful",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        }
    );
});

module.exports = router;