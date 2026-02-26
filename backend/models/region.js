const mongoose = require('mongoose');

const regionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  id: {type: String, required: true, unique: true},

  // GeoJSON polygon
  polygon: {
    type: {
      type: String,
      enum: ['Polygon'],  // Must be 'Polygon'
      required: true
    },
    coordinates: {
      type: [[[Number]]], // Array of arrays of arrays: [[[lng, lat], ...]]
      required: true
    }
  }
});

// Create a 2dsphere index for geospatial queries
regionSchema.index({ polygon: '2dsphere' });

const Region = mongoose.model('Region', regionSchema);

module.exports = Region;