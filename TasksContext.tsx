import React, { createContext, useContext, useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Task } from './types'

type TasksContextType = {
  tasks: Task[]
  addTask: (title: string) => void
  deleteTask: (id: string) => void
  updateTaskTitle: (id: string, title: string) => void
  toggleComplete: (id: string) => void
}

const TasksContext = createContext<TasksContextType | null>(null)

const STORAGE_KEY = '@tasks'

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(data => {
      if (data) setTasks(JSON.parse(data))
    })
  }, [])

  function save(updated: Task[]) {
    setTasks(updated)
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  function addTask(title: string) {
    const task: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      editedAt: null,
      completedAt: null,
    }
    save([task, ...tasks])
  }

  function deleteTask(id: string) {
    save(tasks.filter(t => t.id !== id))
  }

  function updateTaskTitle(id: string, title: string) {
    save(tasks.map(t =>
      t.id === id ? { ...t, title, editedAt: new Date().toISOString() } : t
    ))
  }

  function toggleComplete(id: string) {
    save(tasks.map(t => {
      if (t.id !== id) return t
      const completing = !t.completed
      return {
        ...t,
        completed: completing,
        completedAt: completing ? new Date().toISOString() : null,
      }
    }))
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask, updateTaskTitle, toggleComplete }}>
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TasksContext)
  if (!ctx) throw new Error('useTasks must be used within TasksProvider')
  return ctx
}
