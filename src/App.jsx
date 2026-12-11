import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

// Standalone page — rendered outside the portfolio layout, loaded on demand.
const LovePage = lazy(() => import('./pages/love/LovePage.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
      <Route
        path="/aghakarim-aynur"
        element={
          <Suspense fallback={<div className="min-h-svh bg-lilac-50" />}>
            <LovePage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
