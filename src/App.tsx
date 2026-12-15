import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'

const Home = lazy(() => import('@/pages/Home'))
const Games = lazy(() => import('@/pages/Games'))
const GameDetail = lazy(() => import('@/pages/GameDetail'))
const PricingPage = lazy(() => import('@/pages/PricingPage'))
const Checkout = lazy(() => import('@/pages/Checkout'))
const PaymentSuccess = lazy(() => import('@/pages/PaymentSuccess'))
const PaymentFailed = lazy(() => import('@/pages/PaymentFailed'))
const Login = lazy(() => import('@/pages/Login'))
const Signup = lazy(() => import('@/pages/Signup'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Landing = lazy(() => import('@/pages/Landing'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.getElementById('boot')?.remove()
    }, 450)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <Routes>
      <Route
        path="landing"
        element={
          <Suspense fallback={null}>
            <Landing />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="games" element={<Games />} />
        <Route path="game/:slug" element={<GameDetail />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="payment-success" element={<PaymentSuccess />} />
        <Route path="payment-failed" element={<PaymentFailed />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
