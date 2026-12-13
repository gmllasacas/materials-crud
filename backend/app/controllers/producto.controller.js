const db = require("../models");
const Producto = db.productos;

exports.create = (req, res) => {
  if (!req.body.codigo || !req.body.descripcion) {
    res.status(400).send({
      message: "El código y la descripción no pueden ser nulos"
    });
    return;
  }

  const producto = {
    codigo: req.body.codigo,
    descripcion: req.body.descripcion
  };

  Producto.create(producto)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Error al crear el registro"
      });
    });
};

exports.findAll = (req, res) => {
  var condition = null;

  Producto.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Error al obtener el listado"
      });
    });
};