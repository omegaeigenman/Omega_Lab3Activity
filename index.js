const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json()); // To parse JSON data from the frontend [cite: 222]
app.use(express.static('public')); // To serve your HTML file [cite: 188]

// Data Storage
const items = ['Apple', 'Banana', 'Orange']; // Initial list [cite: 261]

// Routes
app.get('/', (req, res) => {
    res.send('Hello, World!'); // Basic home route [cite: 107]
});

// Get the list of items
app.get('/items', (req, res) => {
    res.json(items); // Sends the array as JSON [cite: 262]
});

// Add a new item to the list
app.post('/items', (req, res) => {
    const newItem = req.body.item;
    items.push(newItem); // Adds new item to the array [cite: 356]
    res.json(items);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`); // [cite: 116]
});