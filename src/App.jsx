import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Examples from './components/Examples'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Examples />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} FitApp Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
