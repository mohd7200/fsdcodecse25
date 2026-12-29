# Student Management REST API

A simple REST API built with Node.js, Express and MongoDB.

## Features
- Add a student using POST `/students`
- Retrieve all students using GET `/students`
- Update a student using PUT `/students/:id`
- Delete a student using DELETE `/students/:id`

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas account

## Installation
```bash
npm install
```

Create a `.env` file:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
PORT=5000
```

Start the server:
```bash
npm start
```

## API testing
Use Postman or Thunder Client. Example request body:
```json
{
  "name": "Aman",
  "age": 20,
  "course": "CSE"
}
```

## GitHub upload
```bash
git init
git add .
git commit -m "Add Express MongoDB student REST API"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Do not upload `.env` or `node_modules`.
