import { useState } from 'react'
import Container from './assets/Components/Container'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    
     <>
      <h1>BMI Calculatore</h1>
      
       <Container />
     </>
  )
}

export default App;
