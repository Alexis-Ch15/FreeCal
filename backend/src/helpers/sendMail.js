import sendMail from "../config/nodemailer.js"

const sendMailToRegister = (userMail, token) => {
  return sendMail(
    userMail,
    "Bienvenido a FreelanceCalc",
    `
      <h1>Confirma tu cuenta</h1>
      <p>Hola, haz clic en el siguiente enlace para confirmar tu cuenta:</p>
      <a href="${process.env.URL_FRONTEND}confirm/${token}">
      Confirmar cuenta
      </a>
      <hr>
      <footer>El equipo de FreelanceCalc te da la más cordial bienvenida.</footer>
    `
  )
}

const sendMailToRecoveryPassword = (userMail, token) => {
  return sendMail(
    userMail,
    "Recupera tu contraseña",
    `
      <h1>FreelanceCalc</h1>
      <p>Has solicitado restablecer tu contraseña.</p>
      <a href="${process.env.URL_FRONTEND}reset/${token}">
      Clic para restablecer tu contraseña
      </a>
      <hr>
      <footer>El equipo de FreelanceCalc te da la más cordial bienvenida.</footer>
    `
  )
}
const sendMailToClient = (userMail, password) => {
    return sendMail(
        userMail,
        "Bienvenido a FreeCalc - Credenciales de acceso",
        `
            <h1>FreeCalc</h1>
            <p>Bienvenido a FreeCalc, estas son tus credenciales de acceso para consultar tus proyectos y cotizaciones:</p>
            <p><strong>Contraseña:</strong> ${password}</p>
            <a href="${process.env.URL_BACKEND}login">Iniciar sesión</a>
            <hr>
            <footer>El equipo de FreeCalc te da la más cordial bienvenida.</footer>
        `
    )
}
export { sendMailToRegister, sendMailToRecoveryPassword,sendMailToClient}
