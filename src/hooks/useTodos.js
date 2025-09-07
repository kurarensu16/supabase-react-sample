import { useState, useEffect } from "react"
import { fetchTodos, addTodo } from "../services/todoService"

export function useTodos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  async function loadTodos() {
    try {
      setLoading(true)
      const data = await fetchTodos()
      setTodos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function createTodo(task) {
    await addTodo(task)
    await loadTodos()
  }

  return { todos, loading, error, createTodo }
}
