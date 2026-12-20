import { useEffect, useState } from 'react'
import './App.css'
function App() {
  const [todos, setTodos] = useState([])
  const getAll = async () => {
    try {
      const res = await fetch("http://localhost:3000/todos")
      const json = await res.json()
      setTodos(json)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getAll()
  }, [])
  return (
    <>
      <ul>
        {
          todos.length > 0 ?
           (<> {todos.map((t) => ( <li>title: {t.title}</li>))} </>)
            :
            (<> <p>No Todos Yet!</p> </>)
           }
      </ul>
    </>
  )
}

export default App
