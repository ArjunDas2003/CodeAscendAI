import { useState, useEffect } from 'react'

function App() {
  const [data, setData] = useState("")

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then(res => res.json())
      .then(data => setData(data.message))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <h1>CodeAscendAI Frontend</h1>
      <p>Backend Status: {data || "Loading..."}</p>
    </div>
  )
}

export default App