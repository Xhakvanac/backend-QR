const RegistroRepository = require("../../domain/RegistroRepository");
const mongoose = require("mongoose");

const RegistroSchema = new mongoose.Schema({
  mensaje: { type: String, required: true },
  fecha: { type: Date, default: Date.now }
});

const RegistroModel = mongoose.model("Registro", RegistroSchema);

class MongoRegistroRepository extends RegistroRepository {
  async save(registro) {
    const newRegistro = new RegistroModel(registro);
    return await newRegistro.save();
  }
}

module.exports = MongoRegistroRepository;
