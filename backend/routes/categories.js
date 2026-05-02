const express = require('express');
const router = express.Router();
const db = require('../db');

// ADD CATEGORY
router.post('/', (req, res) => {
    const { category_name } = req.body;

    db.query(
        'INSERT INTO categories (category_name) VALUES (?)',
        [category_name],
        (err) => {
            if (err) return res.send(err);
            res.send("Category added");
        }
    );
});

// GET CATEGORIES
router.get('/', (req, res) => {
    db.query('SELECT * FROM categories', (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

module.exports = router;