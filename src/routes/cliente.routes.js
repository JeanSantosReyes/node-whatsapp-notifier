const express = require("express");
const router = express.Router();

const { crearCliente } = require("../controllers/cliente.controller");

router.post("/", crearCliente);

module.exports = router;