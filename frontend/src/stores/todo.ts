import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/services/api'

export interface Todo {
  id: string
  name: string
  notes?: string
  order: number
  status: number // 0 = New, 1 = Done
  createdAt: string
  updatedAt: string
}

export interface CreateTodoData {
  name: string
  notes?: string
  order: number
}

export interface UpdateTodoData {
  name?: string
  notes?: string
  order?: number
  status?: number // 0 = New, 1 = Done
}

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchTodos = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.get<Todo[]>('/todo')
      todos.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch todos'
      console.error('Error fetching todos:', err)
    } finally {
      loading.value = false
    }
  }

  const createTodo = async (data: CreateTodoData): Promise<Todo | null> => {
    try {
      const response = await api.post<Todo>('/todo', data)
      todos.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = 'Failed to create todo'
      console.error('Error creating todo:', err)
      return null
    }
  }

  const updateTodo = async (id: string, data: UpdateTodoData): Promise<Todo | null> => {
    try {
      const response = await api.patch<Todo>(`/todo/${id}`, data)
      const index = todos.value.findIndex(todo => todo.id === id)
      if (index !== -1) {
        todos.value[index] = response.data
      }
      return response.data
    } catch (err) {
      error.value = 'Failed to update todo'
      console.error('Error updating todo:', err)
      return null
    }
  }

  const deleteTodo = async (id: string): Promise<boolean> => {
    try {
      await api.delete(`/todo/${id}`)
      todos.value = todos.value.filter(todo => todo.id !== id)
      return true
    } catch (err) {
      error.value = 'Failed to delete todo'
      console.error('Error deleting todo:', err)
      return false
    }
  }

  const toggleTodoStatus = async (id: string): Promise<boolean> => {
    const todo = todos.value.find(t => t.id === id)
    if (!todo) return false

    const newStatus = todo.status === 0 ? 1 : 0 // 0 = New, 1 = Done
    const result = await updateTodo(id, { status: newStatus })
    return result !== null
  }

  const reorderTodos = async (todos: Todo[]): Promise<boolean> => {
    try {
      const updatePromises = todos.map((todo, index) => 
        updateTodo(todo.id, { order: index })
      )
      await Promise.all(updatePromises)
      return true
    } catch (err) {
      error.value = 'Failed to reorder todos'
      console.error('Error reordering todos:', err)
      return false
    }
  }

  const clearError = () => {
    error.value = null
  }

  return {
    todos,
    loading,
    error,
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoStatus,
    reorderTodos,
    clearError
  }
})
