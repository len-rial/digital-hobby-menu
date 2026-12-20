import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import HobbyItem from './components/HobbyItem'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <p>need to make a hero guy</p>
        </div>
        <div>
          <h1>Hobby Menu 2027</h1>
          <HobbyItem title="Crafts!"/>
        </div>
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App
