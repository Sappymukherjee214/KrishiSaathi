const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
    name: { type: String, required: true },
    scientificName: String,
    variety: String,
    growingSeason: [String],
    soilRequirements: String,
    waterNeeds: String,
    pestControl: String,
    marketPrice: Number,
    description: String,
    imageUrl: String,
});

module.exports = mongoose.model('Crop', cropSchema);
