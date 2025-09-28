const express = require('express');
const router = express.Router();
const path = require('path');
const { Country } = require('../models/countryModel');
router.get('/', async (req, res) => {
    try {
        let data = await Country.find({});
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    let country = new Country(req.body);
    try {
        const saved = await country.save();
        res.json(saved);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Country.findByIdAndDelete(req.params.id);
        if (deleted) {
            res.json({ message: 'Deleted Successfully' });
        } else {
            res.status(404).json({ message: 'Country not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})


module.exports = router;