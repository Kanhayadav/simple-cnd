// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// The 'public' directory will hold our HTML, images, etc.
app.use(express.static('public'));

// Create an endpoint that returns the list of image files as JSON
app.get('/api/images', (req, res) => {
    const imagesDirectory = path.join(__dirname, 'public', 'images');

    fs.readdir(imagesDirectory, (err, files) => {
        if (err) {
            console.error("Could not list the directory.", err);
            return res.status(500).json({ error: 'Failed to read image directory' });
        }
        // Filter out any non-image files if you want
        const imageFiles = files.filter(file => /\.(jpe?g|png|gif)$/i.test(file));
        res.json(imageFiles);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});