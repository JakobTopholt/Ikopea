import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import IkopeaLogo from './assets/Ikopea_Logo.svg'
import Header from './Components/Header'
import Footer from './Components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />



      <Footer />

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
