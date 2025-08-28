import mongoose from 'mongoose';

const productSchema = mongoose.Schema({
    user: { // Menghubungkan produk dengan pengguna yang membuatnya
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // Referensi ke model 'User'
    },
    name: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;