import { useState } from 'react'
import './App.css'
import Login from './forms/Login'
import Register from './forms/Register'
export interface User {
username: string;
genero: string;
token: string;
}

function App() {
  const [ user, setUser ] = useState<User | null>(null)
  const [ isFlipped, setIsFlipped ] = useState(false)
    const [ error, setError ] = useState<string | null>(null);


  return (
    <main className="w-full h-full bg-gradient-to-br from-stone-900 via-gray-800 to-zinc-800 flex justify-center items-center">
      {user ? (
        <section className='w-full h-full min-h-screen flex justify-center items-center'>
          <p className='text-4xl text-white'>{`${user.genero === "male" ? "Bienvenido" : "Bienvenida"} ${user.username}`}</p>
          <button className='ml-4 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all' onClick={() => setUser(null)}>Cerrar sesión</button>
        </section>
      ) : (
        <section className='w-full h-full min-h-screen flex justify-center items-center'>
          <div className='w-8/12 h-8/12 flex items-center justify-center [perspective:10000px]'>
            <div
            className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] 
            ${isFlipped === true ? "rotate-y-180" : ""}`}>
              <Login setUser={setUser} setIsFlipped={setIsFlipped} error={error} setError={setError}/>
              <Register setUser={setUser} setIsFlipped={setIsFlipped} error={error} setError={setError}/>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
