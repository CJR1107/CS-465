require('dotenv').config();
const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Login required'
        });
    }

    try {
        req.user = jwt.verify(
            authorization.split(' ')[1],
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};
