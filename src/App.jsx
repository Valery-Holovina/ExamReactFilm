import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import HomePage from './pages/HomePage'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header title="Кінотека Ghibli" />

      <main>
        <HomePage />
      </main>

      <Footer author="Your Name" />
    </div>
  )
}

export default App