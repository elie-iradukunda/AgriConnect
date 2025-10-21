import express from 'express';
import { createUser, getAllUsers, getUserByEmail } from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const router = express.Router();
const SALT_ROUNDS = 10;

// --- REGISTER ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await createUser(name, email, password, role);
    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Registration failed', error: err.message });
  }
});

// --- LOGIN ---
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Fetch user from DB
    const user = await getUserByEmail(email);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // Compare password with hash
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ success: false, message: 'Invalid password' });

    // Generate JWT token
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ success: true, message: 'Login successful', token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Login failed', error: error.message });
  }
});

// --- GET ALL USERS ---
router.get('/', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

export default router;
