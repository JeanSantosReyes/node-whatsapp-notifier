# WhatsApp Notification Backend

Backend desarrollado con **Node.js** y **Express** para enviar notificaciones automáticas por **WhatsApp** utilizando `whatsapp-web.js`.

Este proyecto permite registrar clientes y enviar una notificación por WhatsApp cuando se crea un nuevo cliente. La conexión con WhatsApp se realiza mediante un código QR generado en la terminal.

## ⚙️ Instalación

Clona el repositorio, instala las dependencias y procede a iniciar el servidor en modo desarrollo:

```bash
npm install
npm run dev
```

Al iniciar el proyecto por primera vez, se mostrará un código QR en la terminal. Escanéalo con WhatsApp desde:

```text
WhatsApp > Dispositivos vinculados > Vincular un dispositivo
```

Después de escanear el QR, el backend quedará conectado y listo para enviar notificaciones.

## 🧪 Probar la API

Puedes probar el endpoint usando herramientas como:

* Postman
* Thunder Client
* Insomnia

### Crear un cliente

**Método:**

```http
POST http://localhost:4000/api/clientes
```

### Body JSON

Ejemplo enviando el teléfono sin código de país:

```json
{
  "nombre": "nombre apellido",
  "telefono": "0912345678",
  "email": "correo@example.com"
}
```

También puedes enviar el teléfono ya con código de país:

```json
{
  "nombre": "nombre apellido",
  "telefono": "+593912345678",
  "email": "correo@example.com"
}
```

### Respuesta esperada

```json
{
  "ok": true,
  "message": "Cliente creado correctamente",
  "cliente": {
    "nombre": "nombre apellido",
    "telefono": "0912345678",
    "email": "correo@example.com",
    "estado": true
  },
  "notificacion": {
    "enviada": true,
    "error": null
  }
}
```

## ⚠️ Notas importantes

* Este proyecto utiliza WhatsApp Web mediante `whatsapp-web.js`.
* No compartas tus sesiones, tokens ni variables de entorno.
* Asegúrate de que el archivo `.env` esté incluido en `.gitignore`.
* El uso de automatizaciones debe respetar las políticas de WhatsApp.
* Este proyecto está pensado para notificaciones personales, pruebas o uso interno.
* La primera vez que ejecutes el proyecto deberás escanear el código QR desde WhatsApp.
