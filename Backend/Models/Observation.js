const mongoose = require('mongoose');

// Define the schema
const observationSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  time: { type: String, required: true },
  timezone: { type: String, required: true },
  coordinates_3w: { type: String, required: true },
  coordinates_dec: { type: String, required: true },
  temp_land: { type: Number, required: true },
  temp_sea: { type: Number, required: true },
  humidity: { type: Number, required: true },
  wind_speed: { type: Number, required: true },
  wind_direction: { type: String, required: true },
  precipitation: { type: String, required: true },
  haze: { type: Number, required: true },
  notes: { type: String }
});

// Create a model using the schema
const Observation = mongoose.model('Observation', observationSchema);

module.exports = Observation;
