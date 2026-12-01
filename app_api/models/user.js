const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    name: {
        type: String,
        required: true
    },
    hash: String,
    salt: String
});

userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');
    this.hash = crypto.pbkdf2Sync(
        password, this.salt, 310000, 64, 'sha256'
    ).toString('hex');
};

userSchema.methods.validPassword = function(password) {
    const hash = crypto.pbkdf2Sync(
        password, this.salt, 310000, 64, 'sha256'
    );
    const stored = Buffer.from(this.hash, 'hex');
    return hash.length === stored.length &&
        crypto.timingSafeEqual(hash, stored);
};

userSchema.methods.generateJwt = function() {
    return jwt.sign({
        _id: this._id,
        email: this.email,
        name: this.name
    }, process.env.JWT_SECRET, {
        expiresIn: '1h',
        algorithm: 'HS256'
    });
};

module.exports = mongoose.model('User', userSchema);
