import { Link, Outlet, useLocation } from 'react-router'
import storeAuth from '../context/storeAuth'
import storeProfile from '../context/storeProfile'

const Dashboard = () => {
    const location = useLocation()
    const urlActual = location.pathname
    const { clearToken } = storeAuth()
    const { user } = storeProfile()

return (
        <div className="min-h-screen bg-gray-50 md:flex">
            {/* Menú de navegación lateral */}
            <aside className="border-b border-gray-200 bg-white px-5 py-6 md:w-1/5 md:shrink-0 md:border-r md:border-b-0">
                <h2 className="text-center text-2xl font-semibold uppercase tracking-wide text-gray-700">
                    FreelanceCalc
                </h2>

                <div className="mx-auto mt-6 flex h-28 w-28 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-gray-700">
                    <svg className="h-14 w-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M2 20h20" />
                        <path d="m9 10-2 2 2 2M15 10l2 2-2 2M13 9l-2 6" />
                    </svg>
                    </div>

                {/* Nombre de usuario */}
                <p className="my-4 text-center text-sm font-semibold text-gray-600">
                    <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-green-600"></span>
                    Bienvenido - {user?.nombre || "Usuario"}
                </p>

                {/* Rol de usuario */}
                <p className="text-center text-xs uppercase tracking-wider text-gray-400">
                    Rol - {user?.rol || "Freelancer"}
                </p>

                <hr className="my-5 border-gray-200" />

                {/* Enlaces de navegación */}
                <ul className="space-y-2">
                    <li>
                        <Link
                            to="/dashboard"
                            className={`block rounded-xl px-4 py-2 text-center text-sm font-medium duration-300 ${
                                urlActual === "/dashboard" || urlActual === "/dashboard/"
                                    ? "bg-gray-600 text-white"
                                    : "text-gray-600 hover:bg-gray-900 hover:text-white"
                            }`}
                        >
                            Dashboard
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/dashboard/profile"
                            className={`block rounded-xl px-4 py-2 text-center text-sm font-medium duration-300 ${
                                urlActual.startsWith("/dashboard/profile")
                                    ? "bg-gray-600 text-white"
                                    : "text-gray-600 hover:bg-gray-900 hover:text-white"
                            }`}
                        >
                            Perfil
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/dashboard/list"
                            className={`block rounded-xl px-4 py-2 text-center text-sm font-medium duration-300 ${
                                urlActual.startsWith("/dashboard/list") ||
                                urlActual.startsWith("/dashboard/details") ||
                                urlActual.startsWith("/dashboard/update")
                                    ? "bg-gray-600 text-white"
                                    : "text-gray-600 hover:bg-gray-900 hover:text-white"
                            }`}
                        >
                            Listar
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/dashboard/create"
                            className={`block rounded-xl px-4 py-2 text-center text-sm font-medium duration-300 ${
                                urlActual.startsWith("/dashboard/create")
                                    ? "bg-gray-600 text-white"
                                    : "text-gray-600 hover:bg-gray-900 hover:text-white"
                            }`}
                        >
                            Crear
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/dashboard/chat"
                            className={`block rounded-xl px-4 py-2 text-center text-sm font-medium duration-300 ${
                                urlActual.startsWith("/dashboard/chat")
                                    ? "bg-gray-600 text-white"
                                    : "text-gray-600 hover:bg-gray-900 hover:text-white"
                            }`}
                        >
                            Chat
                        </Link>
                    </li>
                </ul>
            </aside>

            <div className="flex min-h-screen min-w-0 flex-1 flex-col justify-between bg-gray-50">
                {/* Menú de navegación superior */}
                <header className="flex items-center justify-center gap-4 border-b border-gray-200 bg-white px-6 py-3 md:justify-end">
                    {/* Nombre de usuario */}
                    <div className="text-sm font-semibold text-gray-600">
                        {user?.nombre || "Usuario"}
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-gray-100 text-gray-700">
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
                        </svg>
                    </div>

                    {/* Botón salir */}
                    <Link
                        to="/"
                        onClick={() => clearToken()}
                        className="rounded-xl border border-gray-300 bg-gray-600 px-4 py-2 text-sm text-slate-200 duration-300 hover:bg-gray-900 hover:text-white"
                    >
                        Salir
                    </Link>
                </header>

                {/* Contenido principal */}
                <main className="flex-1 overflow-y-auto p-6 sm:p-8">
                    <div className="rounded-xl border border-gray-200 bg-white p-6">
                        <Outlet />
                    </div>
                </main>

                {/* Pie de página */}
                <footer className="border-t border-gray-200 bg-white px-4 py-3">
                    <p className="text-center text-xs text-gray-400 underline">
                        Todos los derechos reservados
                    </p>
                </footer>
            </div>
        </div>
    )
}

export default Dashboard