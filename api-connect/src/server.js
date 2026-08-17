const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/users', userRoutes);

app.use((req, res) => {
  return res.status(404).json({ sucesso: false, mensagem: "Rota não encontrada na API." });
});

app.listen(PORT, () => {
  console.log(`[API Connect] Servidor rodando com sucesso na porta ${PORT}`);
});