// Experiment 4: Basic GraphQL API using express-graphql
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const schema = buildSchema(`
  type Student {
    id: Int
    name: String
    age: Int
  }
  type Query {
    hello: String
    students: [Student]
    student(id: Int!): Student
  }
`);

const students = [
  { id: 1, name: 'Aman', age: 20 },
  { id: 2, name: 'Riya', age: 21 }
];

const root = {
  hello: () => 'Hello from GraphQL!',
  students: () => students,
  student: ({ id }) => students.find(s => s.id === id)
};

app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => console.log('GraphQL API: http://localhost:4000/graphql'));
