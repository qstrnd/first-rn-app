import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useTasks } from '../TasksContext'
import { RootStackParamList } from '../types'

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>

function fmt(iso: string | null): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleString()
}

export default function DetailsScreen({ route, navigation }: Props) {
  const { taskId } = route.params
  const { tasks, updateTaskTitle, toggleComplete } = useTasks()
  const task = tasks.find(t => t.id === taskId)

  const [title, setTitle] = useState(task?.title ?? '')

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>Task not found.</Text>
      </View>
    )
  }

  function handleSave() {
    const trimmed = title.trim()
    if (trimmed && trimmed !== task!.title) {
      updateTaskTitle(taskId, trimmed)
    }
    navigation.goBack()
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <TextInput
        style={styles.titleInput}
        value={title}
        onChangeText={setTitle}
        multiline
        placeholder="Task title"
        placeholderTextColor="#aaa"
      />

      <TouchableOpacity
        style={[styles.completeButton, task.completed && styles.completeButtonDone]}
        onPress={() => toggleComplete(taskId)}
        activeOpacity={0.8}
      >
        <Text style={styles.completeButtonText}>
          {task.completed ? '↩  Mark Incomplete' : '✓  Mark Complete'}
        </Text>
      </TouchableOpacity>

      <View style={styles.meta}>
        <Text style={styles.metaHeading}>Details</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Created</Text>
          <Text style={styles.metaValue}>{fmt(task.createdAt)}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Edited</Text>
          <Text style={styles.metaValue}>{fmt(task.editedAt)}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Completed</Text>
          <Text style={styles.metaValue}>{fmt(task.completedAt)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save & Go Back</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  content: {
    padding: 20,
    gap: 20,
  },
  notFound: {
    textAlign: 'center',
    marginTop: 60,
    color: '#888',
    fontSize: 16,
  },
  titleInput: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111',
    borderBottomWidth: 2,
    borderBottomColor: '#1976d2',
    paddingVertical: 8,
    paddingHorizontal: 0,
    minHeight: 48,
  },
  completeButton: {
    backgroundColor: '#4caf50',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  completeButtonDone: {
    backgroundColor: '#9e9e9e',
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  meta: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    gap: 12,
  },
  metaHeading: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  metaValue: {
    fontSize: 14,
    color: '#111',
    flexShrink: 1,
    textAlign: 'right',
  },
  saveButton: {
    backgroundColor: '#1976d2',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})
