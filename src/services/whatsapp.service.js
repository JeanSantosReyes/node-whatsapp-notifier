const qrcode = require("qrcode-terminal");
const { Client, LocalAuth } = require("whatsapp-web.js");

let whatsappReady = false;

const client = new Client({
  authStrategy: new LocalAuth({
    dataPath: "./.wwebjs_auth",
  }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

client.on("qr", (qr) => {
  console.log("Escanea este QR con WhatsApp:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  whatsappReady = true;
  console.log("WhatsApp conectado correctamente");
});

client.on("auth_failure", (message) => {
  whatsappReady = false;
  console.error("Error de autenticación de WhatsApp:", message);
});

client.on("disconnected", (reason) => {
  whatsappReady = false;
  console.log("WhatsApp desconectado:", reason);
});

const initializeWhatsApp = () => {
  client.initialize();
};

const normalizarTelefono = (telefono) => {
  let numero = telefono.replace(/\D/g, "");

  // Caso Ecuador: si escribes 0991234567, lo convierte a 593991234567
  if (numero.startsWith("0")) {
    numero = `593${numero.substring(1)}`;
  }

  return numero;
};

const enviarMensajeWhatsApp = async (telefono, mensaje) => {
  if (!whatsappReady) {
    throw new Error("WhatsApp todavía no está listo. Escanea el QR primero.");
  }

  const numero = normalizarTelefono(telefono);
  const chatId = `${numero}@c.us`;

  const existeWhatsApp = await client.isRegisteredUser(chatId);

  if (!existeWhatsApp) {
    throw new Error("El número no está registrado en WhatsApp.");
  }

  await client.sendMessage(chatId, mensaje);

  return true;
};

module.exports = {
  initializeWhatsApp,
  enviarMensajeWhatsApp,
};