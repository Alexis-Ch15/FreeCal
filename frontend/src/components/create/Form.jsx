/* eslint-disable react/prop-types */
import { useState } from "react"
import { useFetch } from "../../hooks/useFetch"
import { useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { ToastContainer,toast } from "react-toastify"


const DEFAULT_AVATAR =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
            <circle cx="64" cy="64" r="60" fill="#F3F4F6" stroke="#D1D5DB" stroke-width="2"/>
            <circle cx="64" cy="48" r="18" stroke="#374151" stroke-width="4"/>
            <path d="M28 100c4-18 19-28 36-28s32 10 36 28" stroke="#374151" stroke-width="4" stroke-linecap="round"/>
        </svg>`
    )

export const Form = ({ cliente }) => {
    const [avatar, setAvatar] = useState({
        image: cliente?.portadaProyecto || DEFAULT_AVATAR,
        prompt: "",
        loading: false,
    })

    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm({
        defaultValues: {
            nombreCliente: cliente?.nombreCliente || "",
            identificacionCliente: cliente?.identificacionCliente || "",
            emailCliente: cliente?.emailCliente || "",
            telefonoCliente: cliente?.telefonoCliente || "",
            empresaCliente: cliente?.empresaCliente || "",
            tituloProyecto: cliente?.tituloProyecto || "",
            tipoServicio: cliente?.tipoServicio || "",
            alcanceProyecto: cliente?.alcanceProyecto || "",
            presupuestoEstimado: cliente?.presupuestoEstimado ?? "",
            imageOption: "upload",
        },
    })

    const { fetchDataBackend } = useFetch()
    const selectedOption = watch("imageOption")

    const handleGenerateImage = async () => {
        if (!avatar.prompt.trim()) {
            toast.warning("Escribe una descripción para generar la imagen")
            return
        }

        setAvatar((prev) => ({ ...prev, loading: true }))

        try {
            const blob = await generateAvatar(avatar.prompt)
            const isImage = blob?.type?.startsWith("image/")

            if (!isImage) throw new Error("No es una imagen válida")

            const file = new File([blob], "portada-proyecto.png", { type: blob.type })
            const imageUrl = URL.createObjectURL(blob)

            setAvatar((prev) => ({
                ...prev,
                image: imageUrl,
                loading: false,
            }))

            setValue("imagen", [file])
            setValue("portadaIA", imageUrl)
        } catch (error) {
            console.error(error)
            toast.error("Error al generar la imagen")
            setAvatar((prev) => ({
                ...prev,
                image: DEFAULT_AVATAR,
                loading: false,
            }))
            setValue("portadaIA", DEFAULT_AVATAR)
        }
    }

    const registrarCliente = async (dataForm) => {
        const formData = new FormData()

        Object.keys(dataForm).forEach((key) => {
            if (key === "imagen") {
                if (dataForm.imagen?.[0]) {
                    formData.append("imagen", dataForm.imagen[0])
                }
            } else if (dataForm[key] !== undefined && dataForm[key] !== null) {
                formData.append(key, dataForm[key])
            }
        })

        let url = `${import.meta.env.VITE_BACKEND_URL}/cliente/registro`
        const storedUser = JSON.parse(localStorage.getItem("auth-token") || "{}")
        const token = storedUser?.state?.token

        const headers = {
            "Content-Type": "multipart/form-data",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        }

        let response
        if (cliente?._id) {
            url = `${import.meta.env.VITE_BACKEND_URL}/cliente/actualizar/${cliente._id}`
            response = await fetchDataBackend(url, formData, "PUT", headers)
        } else {
            response = await fetchDataBackend(url, formData, "POST", headers)
        }

        if (response) {
            setTimeout(() => {
                navigate("/dashboard/list")
            }, 2000)
        }
    }

    return (
        <form onSubmit={handleSubmit(registrarCliente)} className="space-y-8">
            <ToastContainer />

            {/* Información del cliente */}
            <fieldset className="rounded-xl border border-gray-200 bg-white p-6">
                <legend className="rounded-md border border-gray-200 bg-gray-50 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-gray-700">
                    Información del cliente
                </legend>

                {/* Identificación / Cédula */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Identificación / Cédula
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <input
                            type="text"
                            inputMode="numeric"
                            placeholder="Ingresa la cédula o RUC"
                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                            {...register("identificacionCliente", {
                                required: "La identificación es obligatoria",
                            })}
                        />
                        <button
                            type="button"
                            className="rounded-xl border border-gray-300 bg-gray-600 px-6 py-2 text-sm text-slate-200 duration-300 hover:bg-gray-900 hover:text-white sm:w-52"
                        >
                            Consultar
                        </button>
                    </div>
                    {errors.identificacionCliente && (
                        <p className="mt-1 text-sm text-red-800">
                            {errors.identificacionCliente.message}
                        </p>
                    )}
                </div>

                {/* Nombres completos */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Nombres completos
                    </label>
                    <input
                        type="text"
                        placeholder="Ingresa nombre y apellido del cliente"
                        className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                        {...register("nombreCliente", {
                            required: "El nombre del cliente es obligatorio",
                        })}
                    />
                    {errors.nombreCliente && (
                        <p className="mt-1 text-sm text-red-800">
                            {errors.nombreCliente.message}
                        </p>
                    )}
                </div>

                {/* Correo y celular */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            placeholder="cliente@empresa.com"
                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                            {...register("emailCliente", {
                                required: "El correo electrónico es obligatorio",
                            })}
                        />
                        {errors.emailCliente && (
                            <p className="mt-1 text-sm text-red-800">
                                {errors.emailCliente.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Celular
                        </label>
                        <input
                            type="text"
                            inputMode="tel"
                            placeholder="Ingresa el celular"
                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                            {...register("telefonoCliente", {
                                required: "El celular es obligatorio",
                            })}
                        />
                        {errors.telefonoCliente && (
                            <p className="mt-1 text-sm text-red-800">
                                {errors.telefonoCliente.message}
                            </p>
                        )}
                    </div>
                </div>

                {/* Empresa (opcional) */}
                <div className="mt-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Empresa / Marca (opcional)
                    </label>
                    <input
                        type="text"
                        placeholder="Ej. Estudio Norte"
                        className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                        {...register("empresaCliente")}
                    />
                </div>
            </fieldset>

            {/* Información del proyecto / cotización */}
            <fieldset className="rounded-xl border border-gray-200 bg-white p-6">
                <legend className="rounded-md border border-gray-200 bg-gray-50 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-gray-700">
                    Información del proyecto
                </legend>

                {/* Título del proyecto */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Título del proyecto
                    </label>
                    <input
                        type="text"
                        placeholder="Ej. Landing page + calculadora"
                        className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                        {...register("tituloProyecto", {
                            required: "El título del proyecto es obligatorio",
                        })}
                    />
                    {errors.tituloProyecto && (
                        <p className="mt-1 text-sm text-red-800">
                            {errors.tituloProyecto.message}
                        </p>
                    )}
                </div>

                {/* Portada / Avatar del proyecto */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Portada o avatar de referencia
                    </label>

                    <div className="mb-2 flex gap-6 text-sm text-gray-600">
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                value="ia"
                                {...register("imageOption", {
                                    required: "Selecciona cómo cargar la imagen",
                                })}
                            />
                            Generar con IA
                        </label>

                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                value="upload"
                                {...register("imageOption", {
                                    required: "Selecciona cómo cargar la imagen",
                                })}
                            />
                            Subir imagen
                        </label>
                    </div>
                    {errors.imageOption && (
                        <p className="text-sm text-red-800">{errors.imageOption.message}</p>
                    )}

                    {selectedOption === "ia" && (
                        <div className="mt-4">
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Prompt para IA
                            </label>
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                <input
                                    type="text"
                                    placeholder="Ej. Mockup minimalista blanco y negro de app web"
                                    className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                                    value={avatar.prompt}
                                    onChange={(e) =>
                                        setAvatar((prev) => ({ ...prev, prompt: e.target.value }))
                                    }
                                />
                                <button
                                    type="button"
                                    onClick={handleGenerateImage}
                                    disabled={avatar.loading}
                                    className="rounded-xl border border-gray-300 bg-gray-600 px-6 py-2 text-sm text-slate-200 duration-300 hover:bg-gray-900 hover:text-white sm:w-52"
                                >
                                    {avatar.loading ? "Generando..." : "Generar con IA"}
                                </button>
                            </div>
                            {avatar.image && (
                                <img
                                    src={avatar.image}
                                    alt="Vista previa IA"
                                    className="mt-3 h-24 w-24 rounded-xl border border-gray-200 object-cover"
                                />
                            )}
                        </div>
                    )}

                    {selectedOption === "upload" && (
                        <div className="mt-4">
                            <input
                                type="file"
                                accept="image/*"
                                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-600"
                                {...register("imagen")}
                            />
                        </div>
                    )}
                </div>

                {/* Tipo de servicio y presupuesto */}
                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="tipoServicio" className="mb-2 block text-sm font-semibold text-gray-700">
                            Tipo de servicio
                        </label>
                        <select
                            id="tipoServicio"
                            defaultValue=""
                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                            {...register("tipoServicio", {
                                required: "El tipo de servicio es obligatorio",
                            })}
                        >
                            <option value="">--- Seleccionar ---</option>
                            <option value="web">Desarrollo Web</option>
                            <option value="movil">Aplicación Móvil</option>
                            <option value="ui_ux">Diseño UI/UX</option>
                            <option value="api_backend">Backend / API</option>
                            <option value="otro">Otro</option>
                        </select>
                        {errors.tipoServicio && (
                            <p className="mt-1 text-sm text-red-800">
                                {errors.tipoServicio.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="presupuestoEstimado" className="mb-2 block text-sm font-semibold text-gray-700">
                            Presupuesto estimado (USD)
                        </label>
                        <input
                            id="presupuestoEstimado"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Ej. 850"
                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                            {...register("presupuestoEstimado")}
                        />
                    </div>
                </div>

                {/* Alcance / observación */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Alcance y notas del proyecto
                    </label>
                    <textarea
                        rows={4}
                        placeholder="Describe entregables, tiempos o requerimientos iniciales"
                        className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700"
                        {...register("alcanceProyecto", {
                            required: "El alcance del proyecto es obligatorio",
                        })}
                    />
                    {errors.alcanceProyecto && (
                        <p className="mt-1 text-sm text-red-800">
                            {errors.alcanceProyecto.message}
                        </p>
                    )}
                </div>
            </fieldset>

            {/* Botón de registro */}
            <button
                type="submit"
                className="w-full rounded-xl bg-gray-600 py-2.5 text-sm font-semibold uppercase tracking-wide text-slate-200 duration-300 hover:bg-gray-900 hover:text-white"
            >
                Registrar cliente
            </button>
        </form>
    )
}