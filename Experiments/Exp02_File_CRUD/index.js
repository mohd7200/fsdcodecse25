// Experiment 2: CRUD operations on files using the fs module
const fs = require('fs');
const file = 'students.txt';

// CREATE
fs.writeFileSync(file, 'Aman,20\nRiya,21\n');
console.log('File created.');

// READ
console.log('\nFile content:\n' + fs.readFileSync(file, 'utf8'));

// UPDATE (append a new record)
fs.appendFileSync(file, 'Rahul,19\n');
console.log('Record appended.');

// READ after update
console.log('\nUpdated content:\n' + fs.readFileSync(file, 'utf8'));

// DELETE
fs.unlinkSync(file);
console.log('File deleted.');
