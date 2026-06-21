export type Task = {
  id: string
  title: string
  completed: boolean
  createdAt: string
  editedAt: string | null
  completedAt: string | null
}

export type RootStackParamList = {
  Home: undefined
  Details: { taskId: string }
}
