import React from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { Feather } from '@expo/vector-icons'
import { PRESSED_OPACITY_EFFECT_FOR_IOS } from './sharedStyles/effectsConstants'

const IconButton = (props) => {
  const { name, color, handlePress } = props

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        pressed ? styles.pressed : null,
      ]}
    >
      <Feather name={name} size={24} color={color} />
    </Pressable>
  )
}

export default IconButton

const styles = StyleSheet.create({
  ...PRESSED_OPACITY_EFFECT_FOR_IOS,
})
