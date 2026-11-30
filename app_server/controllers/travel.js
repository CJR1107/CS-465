'use strict';

const travel = async (req, res, next) => {
    try {
        const port = process.env.PORT || 3000;
        const response = await fetch(
            `http://127.0.0.1:${port}/api/trips`
        );

        if (!response.ok) {
            throw new Error('Unable to retrieve trips');
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travel Packages | Travlr Getaways',
            isTravel: true,
            trips,
            year: new Date().getFullYear()
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { travel };
