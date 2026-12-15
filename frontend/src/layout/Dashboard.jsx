import { Link, Outlet, useLocation } from 'react-router'
import storeAuth from '../context/storeAuth'
import storeProfile from '../context/storeProfile'

const Dashboard = () => {
    const location = useLocation()
    const urlActual = location.pathname
    const { clearToken } = storeAuth()
    const { user } = storeProfile()

    return (
        <div className='min-h-screen bg-gray-100 md:flex'>
            {/* Menú de navegación lateral */}
            <aside className='bg-gray-800 px-5 py-6 md:w-1/5 md:shrink-0'>
                <h2 className='text-center text-3xl font-black text-slate-100'>
                    FreelanceCalc
                </h2>

                <img
                    src='https://cdn-icons-png.flaticon.com/512/2138/2138508.png'
                    alt='Perfil de usuario'
                    width={120}
                    height={120}
                    className='mx-auto mt-6 rounded-full border-2 border-slate-500 p-1 object-cover'
                />

                {/* Nombre de usuario */}
                <p className='my-4 text-center text-sm text-slate-300'>
                    <span className='mr-1.5 inline-block h-3 w-3 rounded-full bg-green-600'></span>
                    Bienvenido - {user?.nombre}
                </p>

                {/* Rol de usuario */}
                <p className='my-4 text-center text-sm text-slate-400'>
                    Rol - {user?.rol}
                </p>

                <hr className='mt-5 border-slate-600' />

                {/* Enlaces de navegación */}
                <ul className='mt-5 space-y-2'>
                    <li className='text-center'>
                        <Link
                            to='/dashboard'
                            className={`block rounded-md px-3 py-2 text-lg font-medium transition-colors ${
                                urlActual === '/dashboard'
                                    ? 'bg-gray-900 text-slate-100'
                                    : 'text-slate-300 hover:bg-gray-700 hover:text-white'
                            }`}
                        >
                            Dashboard
                        </Link>
                    </li>

                    <li className='text-center'>
                        <Link
                            to='/dashboard/profile'
                            className={`block rounded-md px-3 py-2 text-lg font-medium transition-colors ${
                                urlActual === '/dashboard/profile'
                                    ? 'bg-gray-900 text-slate-100'
                                    : 'text-slate-300 hover:bg-gray-700 hover:text-white'
                            }`}
                        >
                            Perfil
                        </Link>
                    </li>

                </ul>
            </aside>

            <div className='flex min-h-screen min-w-0 flex-1 flex-col justify-between bg-gray-100'>
                {/* Menú de navegación superior */}
                <header className='flex items-center justify-center gap-5 bg-gray-800 py-3 px-4 md:justify-end'>
                    {/* Nombre de usuario */}
                    <div className='text-sm font-semibold text-slate-100'>
                        Usuario - {user?.nombre}
                    </div>

                    <div>
                        <img
                            src='https://cdn-icons-png.flaticon.com/512/4715/4715329.png'
                            alt='Avatar de usuario'
                            width={48}
                            height={48}
                            className='rounded-full border-2 border-green-600 object-cover'
                        />
                    </div>

                    {/* Botón salir */}
                    <div>
                        <Link
                            to='/'
                            onClick={() => clearToken()}
                            className='block rounded-lg bg-red-800 px-4 py-1.5 text-center text-sm font-medium text-white transition-colors hover:bg-red-900'
                        >
                            Salir
                        </Link>
                    </div>
                </header>

                
                <main className='flex-1 overflow-y-auto p-6 sm:p-8'>
                    <Outlet />
                </main>

                <footer className='bg-gray-800 py-3 px-4'>
                    <p className='text-center text-sm text-slate-200 underline'>
                        Todos los derechos reservados
                    </p>
                </footer>
            </div>
        </div>
    )
}

export default Dashboard