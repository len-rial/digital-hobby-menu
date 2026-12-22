import { useState } from 'react';
import HobbyItem from './components/HobbyItem';
import './App.css';
import {hobbies} from './hobbies'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <p>need to make a hero guy</p>
          <h1>Hobby Menu 2027</h1>
        </div>
        <div className="hobby-grid">
          {hobbies.map((hobby) => (
            <HobbyItem key={hobby.title} title = {hobby.title}
            details = {hobby.details} image = {hobby.image} tags = {hobby.tags}/>
          ))}
        </div>
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App
