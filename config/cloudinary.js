require('dotenv').config();
const cloudinary = require('cloudinary').v2;
const fs = require('fs');

 // Configuration
 cloudinary.config({ 
    cloud_name: process.env.cloud_name, 
    api_key: process.env.api_key, 
    api_secret: process.env.api_secret,
    api_environment: process.env.api_environment_variable
});

module.exports = cloudinary;
