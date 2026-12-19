import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])

  // Yeni todo ekle
  const addTodo = (text) => {
    if (!text.trim()) return
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    }
    setTodos([...todos, newTodo])
  }

  // Todo tamamlandı / tamamlanmadı
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // Todo sil
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>TodoApp</h1>
        <p className="subtitle">React State Yönetimi</p>
      </header>

      <TodoForm onAdd={addTodo} />

      <div className="stats">
        <span>Toplam: {todos.length}</span>
        <span>Tamamlanan: {completedCount}</span>
      </div>

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}

export default App
