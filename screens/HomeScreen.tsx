import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
} from 'react-native'
import Swipeable from 'react-native-gesture-handler/Swipeable'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useTasks } from '../TasksContext'
import { RootStackParamList, Task } from '../types'

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>

export default function HomeScreen({ navigation }: Props) {
  const { tasks, addTask, deleteTask } = useTasks()
  const [input, setInput] = useState('')

  function handleAdd() {
    if (!input.trim()) return
    addTask(input.trim())
    setInput('')
    Keyboard.dismiss()
  }

  function renderRightActions(id: string) {
    return (
      <TouchableOpacity style={styles.deleteAction} onPress={() => deleteTask(id)}>
        <Text style={styles.deleteActionText}>Delete</Text>
      </TouchableOpacity>
    )
  }

  function renderItem({ item }: { item: Task }) {
    return (
      <Swipeable renderRightActions={() => renderRightActions(item.id)}>
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('Details', { taskId: item.id })}
          activeOpacity={0.7}
        >
          <View style={[styles.dot, item.completed && styles.dotDone]} />
          <Text style={[styles.rowTitle, item.completed && styles.rowTitleDone]}>
            {item.title}
          </Text>
        </TouchableOpacity>
      </Swipeable>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Add one below.</Text>}
        contentContainerStyle={tasks.length === 0 && styles.emptyContainer}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="New task..."
          placeholderTextColor="#aaa"
          returnKeyType="done"
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
    gap: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#888',
  },
  dotDone: {
    backgroundColor: '#4caf50',
    borderColor: '#4caf50',
  },
  rowTitle: {
    fontSize: 16,
    color: '#111',
    flex: 1,
  },
  rowTitleDone: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  deleteAction: {
    backgroundColor: '#e53935',
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
  },
  deleteActionText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
    color: '#aaa',
    fontSize: 15,
    marginTop: 60,
  },
  inputRow: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#fff',
    gap: 8,
  },
  input: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#111',
    backgroundColor: '#fafafa',
  },
  addButton: {
    backgroundColor: '#1976d2',
    borderRadius: 8,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
})
