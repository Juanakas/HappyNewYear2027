import EmailInput from './components/emailInput.jsx'
import Header from './components/header.jsx'
import Footer from './components/Footer.jsx'
import webBg from './assets/web_background.jpeg'

function App() {

  return (
    <>
    <header>
      <Header/>
    </header>
    <main style={{'--web-bg':`url(${webBg})`}}>
      <EmailInput/>
    </main>
    <footer>
      <Footer/>
    </footer>
    </>
  )
}

export default App
