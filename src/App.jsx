import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CompaniesDirectory from './CompaniesDirectory'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <CompaniesDirectory/>
    </>
  )
}

export default App
