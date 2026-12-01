'use strict';

const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();
        return res.status(200).json(trips);
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trips'
        });
    }
};

const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip.find({
            code: req.params.tripCode
        }).exec();

        if (trips.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips);
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trip'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};

const TripModel = require('../models/travlr');

function tripValues(body) {
    const fields = [
        'code', 'name', 'length', 'start',
        'resort', 'perPerson', 'image', 'description'
    ];
    return Object.fromEntries(
        fields.map(field => [field, body[field]])
    );
}

module.exports.tripsAdd = async (req, res) => {
    try {
        const trip = await TripModel.create(tripValues(req.body));
        return res.status(201).json(trip);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

module.exports.tripsUpdate = async (req, res) => {
    try {
        const trip = await TripModel.findOneAndUpdate(
            { code: req.params.tripCode },
            tripValues(req.body),
            { new: true, runValidators: true }
        );
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(trip);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

module.exports.tripsDelete = async (req, res) => {
    try {
        const trip = await TripModel.findOneAndDelete({
            code: req.params.tripCode
        });
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(trip);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
