// Experiment 5: GET, POST, PUT and DELETE routes in Node.js using Express
const express = require('express');
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: 'Aman' },
  { id: 2, name: 'Riya' }
];

app.get('/students', (req, res) => res.json(students));

app.post('/students', (req, res) => {
  const student = { id: Date.now(), name: req.body.name };
  students.push(student);
  res.status(201).json(student);
});

app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: 'Student not found' });
  student.name = req.body.name;
  res.json(student);
});

app.delete('/students/:id', (req, res) => {
  const oldLength = students.length;
  students = students.filter(s => s.id !== Number(req.params.id));
  if (students.length === oldLength) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
});

app.listen(5000, () => console.log('Server running at http://localhost:5000'));
