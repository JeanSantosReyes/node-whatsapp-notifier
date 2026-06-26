const Cliente = require("../models/Cliente");
const { enviarMensajeWhatsApp } = require("../services/whatsapp.service");

const crearCliente = async (req, res) => {
  try {
    const { nombre, telefono, email } = req.body;

    if (!nombre || !telefono) {
      return res.status(400).json({
        ok: false,
        message: "El nombre y el teléfono son obligatorios",
      });
    }

    const existeCliente = await Cliente.findOne({ telefono });

    if (existeCliente) {
      return res.status(409).json({
        ok: false,
        message: "Ya existe un cliente con ese teléfono",
      });
    }

    const cliente = await Cliente.create({
      nombre,
      telefono,
      email,
    });

    const mensaje = `Hola ${nombre}, tu registro fue exitoso en nuestro sistema. Bienvenido/a.`;

    let notificacionEnviada = false;
    let errorNotificacion = null;

    try {
      await enviarMensajeWhatsApp(telefono, mensaje);
      notificacionEnviada = true;
    } catch (error) {
      errorNotificacion = error.message;
      console.error("Error enviando WhatsApp:", error.message);
    }

    return res.status(201).json({
      ok: true,
      message: "Cliente creado correctamente",
      cliente,
      notificacion: {
        enviada: notificacionEnviada,
        error: errorNotificacion,
      },
    });
  } catch (error) {
    console.error("Error creando cliente:", error);

    return res.status(500).json({
      ok: false,
      message: "Error interno del servidor",
    });
  }
};

module.exports = {
  crearCliente,
};