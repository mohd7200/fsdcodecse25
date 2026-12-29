// Experiment 6: Express routes serving separate HTML files using fs
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const pages = path.join(__dirname, 'pages');

function sendPage(fileName, res) {
  fs.readFile(path.join(pages, fileName), 'utf8', (err, data) => {
    if (err) return res.status(500).send('Unable to load page');
    res.type('html').send(data);
  });
}

app.get('/', (req, res) => sendPage('home.html', res));
app.get('/about', (req, res) => sendPage('about.html', res));
app.get('/contact', (req, res) => sendPage('contact.html', res));

app.listen(3000, () => console.log('Open http://localhost:3000'));
