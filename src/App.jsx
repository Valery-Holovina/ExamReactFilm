import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header title="Кінотека Ghibli" />

      <main>
        <h1>Фільми студії Ghibli</h1>
      </main>

      <Footer author="Your Name" />
    </div>
  )
}

export default App