import { useState } from 'react'
import './TodoForm.css'

function TodoForm({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(text)
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Yeni görev yaz..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="todo-btn">
        Ekle
      </button>
    </form>
  )
}

export default TodoForm
