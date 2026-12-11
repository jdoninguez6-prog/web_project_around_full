# Alrededor de los EE. UU. (Around The U.S.)

Aplicación web full stack donde cada persona crea su cuenta, edita su perfil y guarda fotos de lugares en sus propias tarjetas. Es el proyecto final de la serie "Alrededor de los EE. UU." de TripleTen (sprint 16): autenticación en el servidor propio, autorización por dueño y despliegue en la nube.

## Despliegue

- Front end: https://around-web-beryl.vercel.app
- API (back end): https://around-api-sable.vercel.app
- Estado de la API: https://around-api-sable.vercel.app/health

## Funcionalidades

- Registro e inicio de sesión con correo y contraseña (token JWT válido por 7 días).
- La sesión se mantiene al recargar la página.
- Editar nombre, descripción y avatar.
- Agregar y eliminar tarjetas; dar y quitar "me gusta".
- Cada persona ve solo sus tarjetas, y nadie puede borrar ni modificar tarjetas ajenas (403).
- El correo solo se muestra a su dueño. Las contraseñas se guardan como hash y nunca salen en una respuesta.
- Límite de peticiones en /signin y /signup.

## Tecnologías

**Front end:** React 19, TypeScript, Vite, React Router.

**Back end:** Node.js, Express 5, TypeScript, MongoDB con Mongoose, bcryptjs, jsonwebtoken, express-rate-limit, dotenv, CORS.

**Infraestructura:** MongoDB Atlas y Vercel (dos proyectos del mismo repositorio: server y client).

## Ejecutar en local

Servidor (carpeta server): copia .env.example a .env, completa los valores y ejecuta:

    npm install
    npm run dev

Cliente (carpeta client): copia .env.example a .env y ejecuta:

    npm install
    npm run dev

El cliente abre en http://localhost:3000 y la API escucha en http://localhost:3001.

## Estructura

- server/: API REST (rutas /signup, /signin, /users, /cards y /health)
- client/: aplicación React
