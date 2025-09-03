const Registro = require("../domain/Registro");

class RegisterUseCase {
  constructor(registroRepository) {
    this.registroRepository = registroRepository;
  }

  async execute(mensaje) {
    const registro = new Registro({ mensaje });
    return await this.registroRepository.save(registro);
  }
}

module.exports = RegisterUseCase;
