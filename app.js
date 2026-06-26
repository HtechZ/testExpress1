const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/index.html', (req, res) => {
    res.json({ text: 'Hello! This text came from the server.' });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});