import { Router } from "express";
import db from "../database.js";
import bcrypt from "bcryptjs";

const router = Router();

router.post('/register', async (req, res) => {
    const { email, password } = req.body
    if (!req.body.email) {
        return res.status(400).json({error: 'Email is required'})
    }
    if (!req.body.password) {
        return res.status(400).json({error: 'Password is required'})
    }
    const emailCheck = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (emailCheck) {
        return res.status(409).json({error: 'Email already in use'})
    }
    const registerHash = await bcrypt.hash(password, 10);
    const result = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)').run( email, registerHash);
    res.status(201).json({ id: result.lastInsertRowid, email });
});

export default router;