import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import CornerLogo from './components/CornerLogo'
import Home from './pages/Home'
import Program from './pages/Program'
import Speakers from './pages/Speakers'
import Accommodation from './pages/Accommodation'
import GetTickets from './pages/GetTickets'
import VideoBackground from './components/VideoBackground'
import AuroraOverlay from './components/AuroraOverlay'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <VideoBackground />
      <AuroraOverlay />
      <CornerLogo />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/program" element={<Program />} />
        <Route path="/speakers" element={<Speakers />} />
        <Route path="/accommodation" element={<Accommodation />} />
        <Route path="/get-tickets" element={<GetTickets />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
