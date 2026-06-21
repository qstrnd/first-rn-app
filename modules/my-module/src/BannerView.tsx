import { requireNativeViewManager } from 'expo-modules-core'
import React from 'react'
import { ViewProps } from 'react-native'

const NativeBannerView: React.ComponentType<ViewProps> = requireNativeViewManager('Banner')

export default function BannerView(props: ViewProps) {
  return <NativeBannerView {...props} />
}
