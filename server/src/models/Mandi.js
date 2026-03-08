const mongoose = require('mongoose');

const mandiSchema = new mongoose.Schema({
    state: String,
    district: String,
    market: String,
    commodity: { type: String, required: true },
    variety: String,
    minPrice: Number,
    maxPrice: Number,
    modalPrice: Number,
    arrivalDate: String,
    updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Mandi', mandiSchema);
