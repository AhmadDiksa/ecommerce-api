import express from 'express';
import Product from '../models/productModel.js';
import { protect } from '../middleware/authMiddleware.js'; // Impor middleware proteksi

const router = express.Router();

// @desc    Membuat produk baru
// @route   POST /api/products
// @access  Private (membutuhkan login)
router.post('/', protect, async (req, res) => {
    try {
        // Validasi apakah req.body ada dan berisi data
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: 'Request body tidak boleh kosong' });
        }

        const { name, price } = req.body;

        // Validasi field yang diperlukan
        if (!name || !price) {
            return res.status(400).json({ 
                message: 'Nama dan harga produk harus diisi',
                required: ['name', 'price']
            });
        }

        // Validasi tipe data
        if (typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ message: 'Nama produk harus berupa string yang valid' });
        }

        if (typeof price !== 'number' || price <= 0) {
            return res.status(400).json({ message: 'Harga produk harus berupa angka positif' });
        }

        const product = new Product({
            name: name.trim(),
            price,
            user: req.user._id, // Ambil user id dari middleware
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(400).json({ message: error.message });
    }
});

// @desc    Mendapatkan semua produk
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;