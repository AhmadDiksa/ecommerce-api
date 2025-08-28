import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const router = express.Router();

// Fungsi untuk generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1d', // Token berlaku selama 1 hari
    });
};

// @desc    Mendaftarkan pengguna baru
// @route   POST /api/auth/register
router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'Email sudah terdaftar' });
        }

        const user = await User.create({
            email,
            password,
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Data pengguna tidak valid' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Login pengguna & mendapatkan token
// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Email atau password salah' }); // 401 = Unauthorized
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;