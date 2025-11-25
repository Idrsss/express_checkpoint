const express = require('express');
const app = express();
const workingHours = require('./middleware/workingHours');

// Middleware
app.use(workingHours);

// Serve static files like CSS
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/home.html');
});

app.get('/services', (req, res) => {
    res.sendFile(__dirname + '/views/services.html');
});

app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/views/contact.html');
});

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
