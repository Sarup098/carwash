import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatusSection from './components/StatusSection'
import LiveView from './components/LiveView'
import Membership from './components/Membership'
import Services from './components/Services'
import Hours from './components/Hours'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const hour = currentTime.getHours()
  const isOpen = hour >= 7 && hour < 21

  return (
    <div className="app">
      <Navbar />
      <Hero isOpen={isOpen} />
      <StatusSection isOpen={isOpen} currentTime={currentTime} />
      <LiveView />
      <Membership />
      <Services />
      <Hours currentTime={currentTime} />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
