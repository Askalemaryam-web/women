import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { useApp } from './context/AppContext.jsx'
import SafeHerLogo from './components/SafeHerLogo.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const ModulePage = lazy(() => import('./pages/ModulePage.jsx'))
const Auth = lazy(() => import('./pages/Auth.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'))

export default function App() {
  const { user, t } = useApp()
  function ProtectedDashboard() {
    const { role } = useParams()
    if (!user) return <Navigate to="/auth" replace/>
    if (user.role === 'administrator') return <Navigate to="/admin" replace/>
    const normalized = user.role === 'student' ? 'user' : user.role
    if (role !== normalized) return <Navigate to={`/dashboard/${normalized}`} replace/>
    return <Dashboard/>
  }
  function ProtectedAdmin() {
    if (!user) return <Navigate to="/auth" replace/>
    if (user.role !== 'administrator') return <Navigate to={`/dashboard/${user.role === 'student' ? 'user' : user.role}`} replace/>
    return <AdminDashboard/>
  }
  return <Suspense fallback={<div className="page-loading" role="status"><SafeHerLogo compact/><p>{t('loading')}</p></div>}><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="/module/:id/:view?/:itemId?" element={<ModulePage/>}/><Route path="/auth" element={<Auth/>}/><Route path="/dashboard/:role" element={<ProtectedDashboard/>}/><Route path="/admin" element={<ProtectedAdmin/>}/><Route path="*" element={<Home/>}/></Route></Routes></Suspense>
}