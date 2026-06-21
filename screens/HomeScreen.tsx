import React, { useRef, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHeaderHeight } from '@react-navigation/elements'
import Swipeable from 'react-native-gesture-handler/Swipeable'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useTasks } from '../TasksContext'
import { RootStackParamList, Task } from '../types'

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>

export default function HomeScreen({ navigation }: Props) {
  const { tasks, addTask, deleteTask, toggleComplete } = useTasks()
  const [input, setInput] = useState('')
  const insets = useSafeAreaInsets()
  const headerHeight = useHeaderHeight()
  const listRef = useRef<FlatList>(null)

  function handleSubmit() {
    if (!input.trim()) return
    addTask(input.trim())
    setInput('')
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
          <Text style={[styles.rowTitle, item.completed && styles.rowTitleDone]}>
            {item.title}
          </Text>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => toggleComplete(item.id)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            {item.completed && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
        </TouchableOpacity>
      </Swipeable>
    )
  }

  function renderNewItemRow() {
    return (
      <View style={styles.row}>
        <TextInput
          style={styles.newItemInput}
          value={input}
          onChangeText={setInput}
          placeholder="New task..."
          placeholderTextColor="#bbb"
          returnKeyType="done"
          blurOnSubmit={false}
          onSubmitEditing={handleSubmit}
          onFocus={() => listRef.current?.scrollToEnd({ animated: true })}
          underlineColorAndroid="transparent"
        />
      </View>
    )
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
    >
      <FlatList
        ref={listRef}
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        ListFooterComponent={renderNewItemRow()}
        contentContainerStyle={{ paddingBottom: insets.bottom }}
      />
    </KeyboardAvoidingView>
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
  rowTitle: {
    fontSize: 16,
    color: '#111',
    flex: 1,
  },
  rowTitleDone: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#4caf50',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 22,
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
  newItemInput: {
    flex: 1,
    fontSize: 16,
    color: '#111',
    paddingVertical: 0,
  },
})
