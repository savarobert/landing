import './App.css'
import Header from './Components/Header'
import Body from './Components/Body'
import Footer from './Components/Footer'

function App() {
  return (
    <main className="terminal" aria-label="Robert Sava's personal homepage">
      <div className="session" aria-hidden="true">
        <span className="session-host">rob@home</span>
        <span className="session-path">~</span>
        <span className="session-label">personal homepage</span>
      </div>
      <Header />
      <Body />
      <Footer />
    </main>
  )
}

export default App
