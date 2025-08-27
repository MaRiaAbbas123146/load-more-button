import { useState } from 'react'

import './App.css'
import LoadMoreButton from './components'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LoadMoreButton />
    </>
  )
}

export default App
