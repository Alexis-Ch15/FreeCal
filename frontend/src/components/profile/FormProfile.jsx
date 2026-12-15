import { useEffect } from "react"
import storeProfile from "../../context/storeProfile"
import { useForm } from "react-hook-form"
import { ToastContainer } from "react-toastify"

const FormularioPerfil = () => {
    const { user, updateProfile } = storeProfile()
    const { register, handleSubmit, reset, formState: { errors } } = useForm()

    const updateUser = (dataForm) => {
        if (!user?._id) return
        const url = `${import.meta.env.VITE_BACKEND_URL}/actualizarperfil/${user._id}`
        updateProfile(url, dataForm)
    }

    useEffect(() => {
        if (user) {
            reset({
                nombre: user?.nombre,
                apellido: user?.apellido,
                direccion: user?.direccion,
                celular: user?.celular,
                email: user?.email,
            })
        }
    }, [user, reset])

    return (
        <form
            onSubmit={handleSubmit(updateUser)}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
            <ToastContainer />
            {!user?._id && (
                <p className="mb-4 text-sm text-gray-500">Cargando los datos del perfil...</p>
            )}

            <div className="space-y-4">
                <div>
                    <label htmlFor="nombre" className="mb-1.5 block text-sm font-semibold text-gray-700">Nombre</label>
                    <input id="nombre" type="text"placeholder="Ingresa tu nombre" className="block w-full rounded-lg border border-gray-300 bg-slate-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-gray-700 focus:bg-white focus:outline-none"
                        {...register("nombre", { required: "El nombre es obligatorio" })}/>
                    {errors.nombre && (<p className="mt-1 text-xs font-medium text-red-700">{errors.nombre.message}</p>)}
                </div>

                <div>
                    <label htmlFor="apellido" className="mb-1.5 block text-sm font-semibold text-gray-700">Apellido</label>
                    <input id="apellido" type="text" placeholder="Ingresa tu apellido" className="block w-full rounded-lg border border-gray-300 bg-slate-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-gray-700 focus:bg-white focus:outline-none"
                        {...register("apellido", { required: "El apellido es obligatorio" })}/>
                    {errors.apellido && ( <p className="mt-1 text-xs font-medium text-red-700"> {errors.apellido.message}</p>)}
                </div>

                <div>
                    <label
                        htmlFor="direccion"
                        className="mb-1.5 block text-sm font-semibold text-gray-700"
                    >
                        Dirección
                    </label>
                    <input
                        id="direccion"
                        type="text"
                        placeholder="Ingresa tu dirección"
                        className="block w-full rounded-lg border border-gray-300 bg-slate-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-gray-700 focus:bg-white focus:outline-none"
                        {...register("direccion")}
                    />
                    {errors.direccion && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.direccion.message}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="celular"
                        className="mb-1.5 block text-sm font-semibold text-gray-700"
                    >
                        Celular
                    </label>
                    <input
                        id="celular"
                        type="text"
                        inputMode="tel"
                        placeholder="Ingresa tu teléfono"
                        className="block w-full rounded-lg border border-gray-300 bg-slate-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-gray-700 focus:bg-white focus:outline-none"
                        {...register("celular")}
                    />
                    {errors.celular && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.celular.message}
                        </p>
                    )}
                </div>

                {/* Campo Correo Electrónico */}
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-semibold text-gray-700"
                    >
                        Correo electrónico
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Ingresa tu correo"
                        className="block w-full rounded-lg border border-gray-300 bg-slate-50 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-gray-700 focus:bg-white focus:outline-none"
                        {...register("email", { required: "El correo es obligatorio" })}
                    />
                    {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.email.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Botón para actualizar el perfil */}
            <button
                type="submit"
                disabled={!user?._id}
                className="mt-6 w-full cursor-pointer rounded-lg bg-gray-800 px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-slate-100 transition-colors hover:bg-gray-900"
            >
                Actualizar
            </button>
        </form>
    )
}

export default FormularioPerfil