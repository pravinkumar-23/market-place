const express = require('express');
const router = express.Router();
const db = require('../db');


// 🛒 PLACE ORDER
router.post('/', (req, res) => {
    const { buyer_id, product_id, quantity } = req.body;

    if (!buyer_id || !product_id || !quantity) {
        return res.status(400).send({ message: "All fields required" });
    }

    db.query(
        'INSERT INTO orders (buyer_id, product_id, quantity, status) VALUES (?, ?, ?, ?)',
        [buyer_id, product_id, quantity, 'pending'],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Order placed");
        }
    );
});


// 📦 ORDERS PLACED (Buyer)
router.get('/my/:id', (req, res) => {
    db.query(
        `SELECT 
            o.*, 
            p.product_name,
            u.name AS seller_name,
            u.email AS seller_email
         FROM orders o
         JOIN products p ON o.product_id = p.id
         JOIN users u ON p.seller_id = u.id
         WHERE o.buyer_id = ?`,
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});


// 📥 ORDERS RECEIVED (Seller)
router.get('/received/:id', (req, res) => {
    db.query(
        `SELECT 
            o.*, 
            u.name AS buyer_name,
            u.email AS buyer_email,
            p.product_name
         FROM orders o
         JOIN products p ON o.product_id = p.id
         JOIN users u ON o.buyer_id = u.id
         WHERE p.seller_id = ?`,
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send(result);
        }
    );
});


// 🔄 UPDATE ORDER STATUS (Accept / Reject)
router.put('/:id', (req, res) => {
    const { status } = req.body;

    if (!status) {
        return res.status(400).send({ message: "Status required" });
    }

    db.query(
        'UPDATE orders SET status=? WHERE id=?',
        [status, req.params.id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Order updated");
        }
    );
});


// ❌ DELETE ORDER (Buyer)
router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM orders WHERE id=?',
        [req.params.id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Order deleted");
        }
    );
});

module.exports = router;