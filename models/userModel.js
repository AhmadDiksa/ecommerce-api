import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email wajib diisi'],
        unique: true, // Setiap email harus unik
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: [true, 'Password wajib diisi'],
        minlength: 6, // Password minimal 6 karakter
    },
}, {
    timestamps: true,
});

// Middleware Mongoose: Dijalankan SEBELUM dokumen disimpan (.save())
// Kita menggunakan 'function' agar bisa memakai 'this'
userSchema.pre('save', async function (next) {
    // Hanya hash password jika field password diubah (atau baru)
    if (!this.isModified('password')) {
        return next();
    }

    // Generate 'salt' dan hash password
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Method untuk membandingkan password yang diinput dengan yang ada di database
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;