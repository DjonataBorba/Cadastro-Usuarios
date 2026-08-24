import './App.css'
import { useState } from 'react'
import UserCard from './components/UserCard'

function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")
  const [users, setUsers] = useState([])

  function handleSubmit(event) {
    event.preventDefault()

    const newUser = {
      id: Date.now(),
      name,
      email,
      age,
    }

    console.log(users);


    setUsers([...users, newUser])

  }

  return (
    <div className='app'>
      <h1>Cadastro de Usuarios</h1>

      <form onSubmit={handleSubmit}>
        <input type='text' value={name} onChange={event => setName(event.target.value)} placeholder='Name' />
        <input type='email' value={email} onChange={event => setEmail(event.target.value)} placeholder='Email' />
        <input type='number' value={age} onChange={event => setAge(event.target.value)} placeholder='Idade' />

        <button type='submit'>Cadastrar</button>
      </form>
      <div className='user-list'>

        {users.map((user) => (
          <UserCard key={user.id} user={user}/>
        ))}
      </div>

    </div>
  )
}

export default App