import HobbyItem from './components/HobbyItem';
import AddHobbyCard from './components/AddHobbyCard';
import './App.css';
import { useEffect, useState } from 'react';
import { getHobbies } from './db';
import type { Hobby } from './hobbies';
import heroImg from './assets/yearly_goals.jpg';
import Stats from './components/Stats';
import { Routes, Route } from "react-router-dom";
import NavBar from './components/NavBar';

function App() {

  const [hobbies, setHobbies] = useState<Hobby[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getHobbies()
    .then(setHobbies)
    .catch((err) => setError(String(err)));
  }, []);

  async function refresh() {
    try {
      setHobbies(await getHobbies());
    } catch (err) {
      setError(String(err));
    }
  }

  return (
    <>
    <NavBar />
      <section id="center">
        <Routes>
          <Route path="/" element = {
            <>
            <div>
              <img src = {heroImg} className="hero-img"></img>
              <h1>Hobby Menu 2027</h1>
            </div>
            {hobbies && <Stats hobbies={hobbies} />}
            <div className="hobby-grid">
              {error && <p>Couldn't load hobbies... {error}</p>}
              {!error && !hobbies && <p>Loading...</p>}
              {hobbies?.map((hobby) => (
                <HobbyItem key={hobby.id} {...hobby} onChanged={refresh} />
              ))}
              {hobbies && <AddHobbyCard onSaved = {refresh} />}
            </div>
            </>
          } />
          <Route path="/stats" element={hobbies && <Stats hobbies={hobbies} />} />
          </Routes>
        </section>
        </>
  )
}

export default App
