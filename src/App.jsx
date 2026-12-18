import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { useApp } from './context/AppContext.jsx'
import SafeHerLogo from './components/SafeHerLogo.jsx'
import RequireAdmin from './auth/RequireAdmin.jsx'
import AdminLogin from './pages/AdminLogin.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const ModulePage = lazy(() => import('./pages/ModulePage.jsx'))
const Auth = lazy(() => import('./pages/Auth.jsx'))
const IndependentAdminDashboard = lazy(() => import('./admin/AdminDashboard.jsx'))
const IndependentUserDashboard = lazy(() => import('./user/UserDashboard.jsx'))
const IndependentMentorDashboard = lazy(() => import('./mentor/MentorDashboard.jsx'))

function LegacyDashboardRedirect() {
  const { user } = useApp()
  if (!user) return <Navigate to="/auth" replace/>
  const destination = user.role === 'administrator'
    ? '/admin/dashboard/overview'
    : user.role === 'mentor'
      ? '/mentor/dashboard/overview'
      : '/user/dashboard/overview'
  return <Navigate to={destination} replace/>
}

export default function App() {
  const { t } = useApp()
  return <Suspense fallback={<div className="page-loading" role="status"><SafeHerLogo compact/><p>{t('loading')}</p></div>}>
    <Routes>
      <Route path="/admin/login" element={<AdminLogin/>}/>
      <Route element={<RequireAdmin/>}>
        <Route path="/admin" element={<Navigate to="/admin/dashboard/overview" replace/>}/>
        <Route path="/admin/dashboard/*" element={<IndependentAdminDashboard/>}/>
        <Route path="/admin/*" element={<Navigate to="/admin/dashboard/overview" replace/>}/>
      </Route>
      <Route path="/user/dashboard/*" element={<IndependentUserDashboard/>}/>
      <Route path="/mentor/dashboard/*" element={<IndependentMentorDashboard/>}/>
      <Route path="/dashboard/:role" element={<LegacyDashboardRedirect/>}/>
      <Route element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="/module/:id/:view?/:itemId?" element={<ModulePage/>}/>
        <Route path="/auth" element={<Auth/>}/>
        <Route path="*" element={<Home/>}/>
      </Route>
    </Routes>
  </Suspense>
}