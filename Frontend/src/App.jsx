import { useState } from 'react'
import Header from './components/Header/Header.jsx'
import Books from './pages/Books/Books.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Books />
    </>
  )
}

export default App
