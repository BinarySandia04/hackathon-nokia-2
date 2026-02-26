const mongoose = require('mongoose');

const organizationSchema = new mongoose.Schema({
    label: { type: String, required: true },
    avatar: {
        src: {
          type: String,
          default: 'https://github.com/nuxt-hub.png', // Default placeholder image
        }
    }, // Optional URL to an icon representing the organization
    devices: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Device',
        },
    ],
    regions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Region'
        }
    ]
});

const Organization = mongoose.model('Organization', organizationSchema);

module.exports = Organization;