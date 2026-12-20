import { HashRouter, Link, Outlet, Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import OrderPage from './pages/OrderPage'

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Outlet />
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders/:orderId" element={<OrderPage />} />
          <Route path="*" element={<main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><h1 className="text-2xl font-bold text-ink">Страница не найдена</h1><Link to="/" className="mt-4 inline-block text-brand hover:text-brand-hover">Вернуться к заявкам</Link></main>} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
