'use strict';

const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');
const authentication = require('../controllers/authentication');
const auth = require('../config/auth');


router.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

router.post('/login', authentication.login);

router.route('/trips')
    .get(tripsController.tripsList)
    .post(auth, tripsController.tripsAdd);

router.route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(auth, tripsController.tripsUpdate)
    .delete(auth, tripsController.tripsDelete);

module.exports = router;
