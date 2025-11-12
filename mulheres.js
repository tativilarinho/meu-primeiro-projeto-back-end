import express from 'express';
import { conectaBancoDeDados } from './bancoDeDados.js';
import Mulher from './mulherModel.js';
import cors from 'cors';

conectaBancoDeDados();

const app = express();
app.use(express.json());
app.use(cors())

const porta = 3333;

// GET
app.get('/mulheres', async (req, res) => {
  try {
    const mulheres = await Mulher.find();
    res.json(mulheres);
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: 'Erro ao buscar mulheres' });
  }
});

// POST
app.post('/mulheres', async (req, res) => {
  const novaMulher = new Mulher(req.body);
  try {
    const mulherCriada = await novaMulher.save();
    res.status(201).json(mulherCriada);
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: 'Erro ao criar mulher' });
  }
});

// PATCH
app.patch('/mulheres/:id', async (req, res) => {
  try {
    const mulherEncontrada = await Mulher.findById(req.params.id);
    if (!mulherEncontrada) return res.status(404).json({ mensagem: 'Mulher não encontrada' });

    Object.assign(mulherEncontrada, req.body);
    const mulherAtualizada = await mulherEncontrada.save();
    res.json(mulherAtualizada);
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: 'Erro ao atualizar mulher' });
  }
});

// DELETE
app.delete('/mulheres/:id', async (req, res) => {
  try {
    await Mulher.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Mulher deletada com sucesso!' });
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: 'Erro ao deletar mulher' });
  }
});

app.listen(porta, () => console.log(`Servidor rodando na porta ${porta}`));