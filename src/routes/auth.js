import { Router } from "express";
import db from "../database.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

router.post('/login', async (req, res) => {
    const { email, password } = req.body
    if (!req.body.email) {
        return res.status(400).json({error: 'Email is required'})
    }
    if (!req.body.password) {
        return res.status(400).json({error: 'Password is required'})
    }
    const emailCheck = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!emailCheck) {
        return res.status(401).json({error: 'Invalid email or password'})
    }
    const conference = await bcrypt.compare(password, emailCheck.password);
    if (!conference) {
        return res.status(401).json({error: 'Invalid email or password'})
    }
    const token = jwt.sign({ id: emailCheck.id }, process.env.JWT_SECRET, { expiresIn: '1h'});
    res.json({token});
});

export default router;