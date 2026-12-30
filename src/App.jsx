//import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
import EmailInput from './components/emailInput.jsx'
import Header from './components/header.jsx'
import Footer from './components/Footer.jsx'

function App() {

  return (
    <>
    <header>
      <Header/>
    </header>
    <main>
      <EmailInput/>
    </main>
    <footer>
      <Footer/>
    </footer>
    </>
  )
}

export default App
