class Registro {
  constructor({ mensaje, fecha }) {
    this.mensaje = mensaje;
    this.fecha = fecha || new Date();
  }
}

module.exports = Registro;
