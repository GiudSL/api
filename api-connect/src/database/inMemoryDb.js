const users = [
  { id: 1, nome: "Ana Silva", email: "ana.silva@email.com", idade: 28 },
  { id: 2, nome: "Carlos Oliveira", email: "carlos.o@email.com", idade: 34 }
];

let nextId = 3;

const getNextId = () => nextId++;

module.exports = { users, getNextId };