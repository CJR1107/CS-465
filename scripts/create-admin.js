require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../app_api/models/user');
require('../app_api/models/db');

async function createAdmin() {
    try {
        await mongoose.connection.asPromise();

        const email = 'admin@travlr.com';
        const password = process.env.ADMIN_PASSWORD;

        if (!password) {
            throw new Error('Admin password required');
        }

        let user = await User.findOne({ email });

        if (!user) {
            user = new User({
                name: 'Travlr Administrator',
                email: email
            });
        }

        user.setPassword(password);
        await user.save();

        console.log('Administrator account created.');
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
