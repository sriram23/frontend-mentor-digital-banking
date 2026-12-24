import './App.css'
import Features from './components/Features/Features'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'

function App() {
  return (
    <main>
      <div className="header-section">
        <Header/>
      </div>
      <div className="other-sections">
        <Hero/>
        <Features />
      </div>
    </main>
  )
}

export default App
