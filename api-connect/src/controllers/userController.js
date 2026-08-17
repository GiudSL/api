const { users, getNextId } = require('../database/inMemoryDb');

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const getAllUsers = (req, res) => {
  return res.status(200).json({ sucesso: true, quantidade: users.length, dados: users });
};

const getUserById = (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === parseInt(id, 10));

  if (!user) {
    return res.status(404).json({ sucesso: false, mensagem: `Usuário com ID ${id} não foi encontrado no sistema.` });
  }

  return res.status(200).json({ sucesso: true, dados: user });
};

const createUser = (req, res) => {
  const { nome, email, idade } = req.body;

  if (!nome || !email || idade === undefined || idade === null) {
    return res.status(400).json({
      sucesso: false,
      erro: { codigo: "DADOS_INCOMPLETOS", mensagem: "Os campos 'nome', 'email' e 'idade' são de preenchimento obrigatório." }
    });
  }

  if (typeof nome !== 'string' || nome.trim().length < 3) {
    return res.status(400).json({
      sucesso: false,
      erro: { codigo: "NOME_INVALIDO", mensagem: "O campo 'nome' deve ser um texto contendo no mínimo 3 caracteres." }
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      sucesso: false,
      erro: { codigo: "EMAIL_INVALIDO", mensagem: "O 'email' fornecido possui um formato inválido." }
    });
  }

  const idadeNumerica = Number(idade);
  if (isNaN(idadeNumerica) || idadeNumerica <= 0 || !Number.isInteger(idadeNumerica)) {
    return res.status(400).json({
      sucesso: false,
      erro: { codigo: "IDADE_INVALIDA", mensagem: "O campo 'idade' deve ser um número inteiro maior que zero." }
    });
  }

  const newUser = { id: getNextId(), nome: nome.trim(), email: email.toLowerCase().trim(), idade: idadeNumerica };
  users.push(newUser);

  return res.status(201).json({ sucesso: true, mensagem: "Usuário cadastrado com sucesso!", dados: newUser });
};

const updateUser = (req, res) => {
  const { id } = req.params;
  const { nome, email, idade } = req.body;
  const userIndex = users.findIndex(u => u.id === parseInt(id, 10));

  if (userIndex === -1) {
    return res.status(404).json({ sucesso: false, mensagem: `Usuário com ID ${id} não foi encontrado no sistema.` });
  }

  if (!nome && !email && !idade) {
    return res.status(400).json({ sucesso: false, mensagem: "Informe ao menos um campo para atualização." });
  }

  if (nome) users[userIndex].nome = nome;
  if (email) users[userIndex].email = email;
  if (idade) users[userIndex].idade = Number(idade);

  return res.status(200).json({ sucesso: true, mensagem: "Usuário atualizado com sucesso!", dados: users[userIndex] });
};

const deleteUser = (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === parseInt(id, 10));

  if (userIndex === -1) {
    return res.status(404).json({ sucesso: false, mensagem: `Usuário com ID ${id} não foi encontrado no sistema.` });
  }

  users.splice(userIndex, 1);
  return res.status(200).json({ sucesso: true, mensagem: `Usuário com ID ${id} foi removido com sucesso do sistema.` });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };