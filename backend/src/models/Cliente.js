import mongoose, { Schema, model } from "mongoose"
import bcrypt from "bcryptjs"

const clienteSchema = new Schema(
  {
    nombreCliente: {
      type: String,
      required: true,
      trim: true,
    },
    identificacionCliente: {
      type: String,
      trim: true,
    },
    emailCliente: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    passwordCliente: {
      type: String,
      required: true,
    },
    telefonoCliente: {
      type: String,
      required: true,
      trim: true,
    },
    empresaCliente: {
      type: String,
      trim: true,
      default: "",
    },

    tituloProyecto: {
      type: String,
      required: true,
      trim: true,
    },
    tipoServicio: {
      type: String,
      required: true,
      trim: true,
    },
    alcanceProyecto: {
      type: String,
      required: true,
      trim: true,
    },
    presupuestoEstimado: {
      type: Number,
      default: 0,
      min: 0,
    },
    fechaInicio: {
      type: Date,
      default: Date.now,
    },
    fechaEntrega: {
      type: Date,
      default: null,
    },
    estadoProyecto: {
      type: String,
      enum: ["cotizacion", "aprobado", "en_progreso", "completado", "cancelado"],
      default: "cotizacion",
    },

    portadaProyecto: {
      type: String,
      trim: true,
    },
    portadaProyectoID: {
      type: String,
      trim: true,
    },

    confirmEmail: {
      type: Boolean,
      default: false,
    },
    token: {
      type: String,
      default: null,
    },
    rol: {
      type: String,
      default: "cliente",
    },
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Freelancer",
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

clienteSchema.methods.encryptPassword = async function (password) {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

clienteSchema.methods.matchPassword = async function (password) {
  return bcrypt.compare(password, this.passwordCliente)
}

export default model("Cliente", clienteSchema)