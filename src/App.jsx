import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const ModulePage = lazy(() => import('./pages/ModulePage.jsx'))
const Auth = lazy(() => import('./pages/Auth.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))

export default function App() {
  return <Suspense fallback={<div className="page-loading" role="status"><span className="brand-mark"><span>sh</span><i/></span><p>Opening your SafeHer space…</p></div>}><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="/module/:id/:view?/:itemId?" element={<ModulePage/>}/><Route path="/auth" element={<Auth/>}/><Route path="/dashboard/:role" element={<Dashboard/>}/><Route path="*" element={<Home/>}/></Route></Routes></Suspense>
}