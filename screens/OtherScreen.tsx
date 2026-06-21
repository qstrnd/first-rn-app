import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function OtherScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.placeholder}>Other</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  placeholder: {
    fontSize: 18,
    color: '#aaa',
  },
})
