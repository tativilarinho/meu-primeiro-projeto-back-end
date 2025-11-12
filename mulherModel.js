import mongoose from 'mongoose';

const MulherSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  imagem: String,
  minibio: String,
  citacao: String
});

const Mulher = mongoose.model('Mulher', MulherSchema);

export default Mulher;
