import { useState } from 'react';
import HobbyItem from './components/HobbyItem';
import './App.css';
import {hobbies} from './hobbies'
import heroImg from './assets/yearly_goals.jpg';
import {About, Home} from './components/navpages'

function App() {

  return (
    <>
      <section id="center">
        <div>
          <img src = {heroImg} className="hero-img"></img>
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
