require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const pool = require('./db');

const bodyParser = require("body-parser");

const User = require('./models/user');
const Region = require('./models/region');
const Organization = require('./models/organization');
const Device = require('./models/device');

app.use(cors());
app.use(express.json());

app.use(bodyParser.json());

// Health check
app.get("/api/", (req, res) => {
  res.json({ status: "API running 🚀" });
});

app.post("/api/user/register", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.json({ message: 'ok' });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Example POST route
app.post("/api/register_zone", async (req, res) => {
  const data = req.body;
  console.log(data);

  let id = data['id'];
  let name = data['name'];
  let coordinates = data['coordinates'];

  try {
    const newRegion = new Region({
      name: name,
      id: id,
      polygon: {
        type: 'Polygon',
        coordinates
      }
    });

    newRegion.save();
    
    // Find organization
    const org = await Organization.findOne({ label: data['org'] });

    if (!org) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    // Append region to organization
    org.regions.push(newRegion._id);

    await org.save(); // save the updated organization

    res.status(201).json({ message: 'Region added successfully', region: newRegion });
  } catch (error) {
    console.error('Error adding region:', error);
  } 
});

app.post("/api/delete_zone", async (req, res) => {
  const data = req.body;
  console.log(data);
  
  let id = data['id'];
  try {
    await Region.deleteOne({ id: id });
    res.json({ status: 'ok' });
  } catch (error) {
    console.error('Error deleting region:', error);
  }
});

app.get("/api/get_zones", async (req, res) => {
  const organization = await Organization.findOne({label: req.query.org}).populate('regions');
  const regions = organization.regions;
  res.json(regions);
});

let latitude = 0
let longitude = 0

app.get("/api/get_locations", async (req, res) => {
  res.json({ lat: latitude, long: longitude });
});

app.post("/api/send_location", async (req, res) => {
  const data = req.body;
  let lat = data['lat'];
  let lng = data['long'];
  let phone = data['phone'];

  latitude = lat
  longitude = lng

  console.log(`Received location: lat=${lat}, lng=${lng}, phone=${phone}`);
  let radius = 3000;

  // Call nokia api
  const options = {
    method: 'POST',
    url: 'https://network-as-code.p-eu.rapidapi.com/location-verification/v1/verify',
    headers: {
      'x-rapidapi-key': '7824879d1fmshb119c865abc4f6dp1e1091jsn523465580504',
      'x-rapidapi-host': 'network-as-code.nokia.rapidapi.com',
      'Content-Type': 'application/json'
    },
    data: {
      device: {
        phoneNumber: phone
      },
      area: {
        areaType: 'CIRCLE',
        center: {
          latitude: lat,
          longitude: lng
        },
        radius
      }
    }
  };

	try {
		const response = await axios.request(options);
		// console.log(response.data);
	} catch (error) {
		console.error(error);
	}

  // console.log(data);
});

app.post("/api/organizations/create", async (req, res) => {
  let label = req.body.label;
  let icon = req.body.icon;
  try {
    let newOrganization = await Organization.create({
      label,
      icon
    });
    res.json(newOrganization);
  } catch(error){
    console.log(error);
  }
});

app.get("/api/organizations/fetch", async (req, res) => {
  const organizations = await Organization.find({});
  res.json(organizations);
});

app.post("/api/chat", async (req, res) => {
  const data = req.body;
  console.log(data);
  
  res.json({
    messages: [
      {
        role: 'assistant',
        content: 'Hello! How can I assist you today?'
      }
    ]
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const axios = require('axios');