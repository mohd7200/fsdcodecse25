// Experiment 8: MongoDB CRUD operations
// Run these commands in mongosh after selecting studentDB.
use studentDB

// Insert 5 student records
db.students.insertMany([
  { name: "Aman", age: 19, course: "CSE" },
  { name: "Riya", age: 21, course: "IT" },
  { name: "Rahul", age: 22, course: "CSE" },
  { name: "Neha", age: 20, course: "ECE" },
  { name: "Karan", age: 23, course: "CSE" }
])

// Find students older than 20
db.students.find({ age: { $gt: 20 } })

// Update one student's age using $set
db.students.updateOne(
  { name: "Aman" },
  { $set: { age: 20 } }
)

// Delete one student
db.students.deleteOne({ name: "Neha" })

// Display remaining records
db.students.find()
