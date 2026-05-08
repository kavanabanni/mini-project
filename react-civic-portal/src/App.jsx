import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SubmitComplaint from './pages/SubmitComplaint'
import TrackStatus from './pages/TrackStatus'
import Login from './pages/Login'
import Register from './pages/Register'
import Chatbot from './components/Chatbot'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submit-complaint" element={<SubmitComplaint />} />
          <Route path="/track-status" element={<TrackStatus />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App
