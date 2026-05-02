const express = require('express');
const router = express.Router();
const db = require('../db');


// 🟢 ADD PRODUCT
router.post('/', (req, res) => {
    const { product_name, price, category_id, seller_id } = req.body;

    db.query(
        'INSERT INTO products (product_name, price, category_id, seller_id) VALUES (?, ?, ?, ?)',
        [product_name, price, category_id, seller_id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Product added");
        }
    );
});


// 🟢 GET ALL PRODUCTS (FOR USERS / BUYERS)
router.get('/', (req, res) => {
    db.query(
        `SELECT p.*, u.name AS seller_name, c.category_name
         FROM products p
         JOIN users u ON p.seller_id = u.id
         LEFT JOIN categories c ON p.category_id = c.id`,
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});


// 🟢 GET MY PRODUCTS (SELLER)
router.get('/my/:id', (req, res) => {
    db.query(
        'SELECT * FROM products WHERE seller_id=?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});


// 🟡 UPDATE PRODUCT (SELLER)
router.put('/:id', (req, res) => {
    const { product_name, price, category_id } = req.body;

    db.query(
        'UPDATE products SET product_name=?, price=?, category_id=? WHERE id=?',
        [product_name, price, category_id, req.params.id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Product updated");
        }
    );
});


// 🔴 DELETE PRODUCT (SELLER / ADMIN)
router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM products WHERE id=?',
        [req.params.id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Product deleted");
        }
    );
});

module.exports = router;