import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import Solutions from './pages/Solutions'
import Cases from './pages/Cases'
import Inquiry from './pages/Inquiry'
import Channel from './pages/Channel'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/inquiry" element={<Inquiry />} />
        <Route path="/channel" element={<Channel />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}
