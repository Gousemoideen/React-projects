import { useState } from 'react'
import './App.css'
import To_do from './To_do'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <To_do></To_do>
        
    </>
  )
}

export default App
