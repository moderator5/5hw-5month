import { useState, useRef, useMemo, useCallback } from 'react'

const USERS = [
  { 
    id: 1,
     name: 'Emir',
     email: 'Emir@gmail.com',
     phone: '+996 555 555 555' 
    },

  {
     id: 2,
     name: 'Bermet',
     email: 'Bermet@gmail.com',
     phone: '+996 777 777 777' 
    },

  { 
    id: 3,
     name: 'Erbol',
     email: 'Erbol@gmail.com',
     phone: '+996 888 888 888'
     },

  {
     id: 4,
     name: 'Rayana',
     email: 'Rayana@gmail.com',
     phone: '+996 999 999 999' 
    }
]

export default function Users() {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [selectedUser, setSelectedUser] = useState(null)

  const [lastUserForRender, setLastUserForRender] = useState(null)

  const lastSelectedUserRef = useRef(null)

  const selectUser = useCallback((user) => {
    setSelectedUser(user)
    lastSelectedUserRef.current = user      
    setLastUserForRender(user)              
  }, [])

  const filteredUsers = useMemo(() => {
    return USERS
      .filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) =>
        a[sortBy].localeCompare(b[sortBy])
      )
  }, [search, sortBy])

  return (
    <div className="container">
      <h2>Users</h2>

      <input
        placeholder="Поиск по имени"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="name">Сортировать по имени</option>
        <option value="email">Сортировать по email</option>
      </select>

      <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            <button onClick={() => selectUser(user)}>
              {user.name}
            </button>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <div className="card">
          <h3>Выбранный пользователь</h3>
          <p>Имя: {selectedUser.name}</p>
          <p>Email: {selectedUser.email}</p>
          <p>Телефон: {selectedUser.phone}</p>
        </div>
      )}

      {lastUserForRender && (
        <div className="card muted">
          <h3>Последний выбранный </h3>
          <p>Имя: {lastUserForRender.name}</p>
          <p>Email: {lastUserForRender.email}</p>
          <p>Телефон: {lastUserForRender.phone}</p>
        </div>
      )}
    </div>
  )
}
