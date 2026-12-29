# Experiment 9 – Student REST API

## Setup
1. Ensure MongoDB is running locally, or use a MongoDB Atlas connection string.
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI` in `.env`.
4. Run `npm install` and `npm start`.

## API endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by MongoDB ID |
| DELETE | `/students/:id` | Delete a student by MongoDB ID |

Example POST/PUT JSON:
```json
{ "name": "Aman", "age": 20, "course": "CSE" }
```
Use the `_id` returned by MongoDB for PUT and DELETE.
