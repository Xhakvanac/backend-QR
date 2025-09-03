const MongoRegistroRepository = require("../../db/MongoRegistroRepository");
const RegisterUseCase = require("../../../application/RegisterUseCase");

class RegistroController {
  static async create(req, res) {
    try {
      const { mensaje } = req.body;
      if (!mensaje) {
        return res.status(400).json({ error: "El campo 'mensaje' es requerido" });
      }

      const repository = new MongoRegistroRepository();
      const useCase = new RegisterUseCase(repository);

      const result = await useCase.execute(mensaje);
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = RegistroController;
