import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import BannerView from '../modules/my-module/src/BannerView'

export default function OtherScreen() {
  return (
    <View style={styles.container}>
      <BannerView style={styles.banner} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
    gap: 24,
  },
  banner: {
    width: 200,
    height: 200,
  },
})
