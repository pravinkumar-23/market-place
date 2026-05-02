const express = require('express');
const router = express.Router();
const db = require('../db');


// 👤 GET ALL USERS
router.get('/users', (req, res) => {
    db.query(
        'SELECT id, name, email, role FROM users WHERE role != "admin"',
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});

// ❌ DELETE USER
router.delete('/users/:id', (req, res) => {
    db.query('DELETE FROM users WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.send("User deleted");
    });
});


// 📦 GET ALL PRODUCTS
router.get('/products', (req, res) => {
    db.query(
        `SELECT p.*, u.name AS seller_name
         FROM products p
         JOIN users u ON p.seller_id = u.id`,
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});

// ❌ DELETE PRODUCT
router.delete('/products/:id', (req, res) => {
    db.query('DELETE FROM products WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Product deleted");
    });
});


// 🛒 GET ALL ORDERS
router.get('/orders', (req, res) => {
    db.query(
        `SELECT o.*, u.name AS buyer_name, p.product_name
         FROM orders o
         JOIN users u ON o.buyer_id = u.id
         JOIN products p ON o.product_id = p.id`,
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});

// ❌ DELETE ORDER
router.delete('/orders/:id', (req, res) => {
    db.query('DELETE FROM orders WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Order deleted");
    });
});

module.exports = router;