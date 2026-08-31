import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ShlokaDetail from './pages/ShlokaDetail.jsx'
import Chant from './pages/Chant.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shloka/:id" element={<ShlokaDetail />} />
        <Route path="/chant/:id?" element={<Chant />} />
      </Route>
    </Routes>
  )
}

export default App
