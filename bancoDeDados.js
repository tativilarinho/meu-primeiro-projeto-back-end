import mongoose from 'mongoose';
require('dotenv').config()

export async function conectaBancoDeDados() {
  try {
    console.log('Conexão com o banco de dados iniciou');

    await mongoose.connect(process.env.MONGO_URL);

    console.log('Conexão com o banco de dados feita com sucesso!');
  } catch (erro) {
    console.log('Erro ao conectar com o banco:', erro);
  }
}
