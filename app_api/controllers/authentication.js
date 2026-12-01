const User = require('../models/user');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email || !password) {
            return res.status(400).json({
                message: 'Email and password required'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user || !user.validPassword(password)) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        return res.status(200).json({
            token: user.generateJwt()
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to log in'
        });
    }
};

module.exports = { login };
