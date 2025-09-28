const mongoose = require('mongoose');

let countrySchema = new mongoose.Schema({
name: String,
capital: String,
pop:Number,
img: String
})
exports.Country = mongoose.model('Country', countrySchema);