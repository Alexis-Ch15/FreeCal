import { BrowserRouter, Route, Routes, Navigate } from 'react-router'
import Login from './pages/Login'
import { Register } from './pages/Register'
import { Forgot } from './pages/Forgot'
import { Reset } from './pages/Reset'
import { Confirm } from './pages/Confirm'
import Dashboard from './layout/Dashboard'
import PublicRoute from './routes/PublicRoute'
import ProtectedRoute from './routes/ProtectedRoute'
import { useEffect } from 'react'
import storeProfile from './context/storeProfile'
import storeAuth from './context/storeAuth'
import FormularioPerfil from './components/profile/FormProfile'
import { CardProfile } from './components/CardProfile'

function App() {
  const { profile} = storeProfile()
  const { token } = storeAuth()

  useEffect(() => {
    if(token){
      profile()
    }
  }, [token])
  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route element={<PublicRoute />}>
            <Route index element={<Login />} />
            <Route path='login' element={<Login />} />
            <Route path='register' element={<Register />} />
            <Route path='forgot' element={<Forgot />} />
            <Route path='forgot/:id' element={<Forgot />} />
            <Route path='reset/:token' element={<Reset />} />
            <Route path='confirm/:token' element={<Confirm />} />
            <Route path='confirmar/:token' element={<Confirm />} />
            <Route path='*' element={<Navigate to="/login" />} />
          </Route>

          <Route
            path='/dashboard'
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<CardProfile />} />
            <Route path='profile' element={<FormularioPerfil />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
