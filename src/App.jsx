import { useState } from 'react'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Footer from './Component/Footer/Footer'

function App() {
  // const [count, setCount] = useState(0)
  return (
    <div>

      <Navbar />
      <Hero />
      <Footer />
    </div>
  )
}

export default App
