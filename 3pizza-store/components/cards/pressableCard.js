import { Pressable, View, StyleSheet } from 'react-native'
import {
  BOX_SHADOW_STYLES,
  PRESSED_OPACITY_EFFECT_FOR_IOS,
} from '../sharedStyles/effectsConstants'

const PressableCard = (props) => {
  const { children, style, handlePress, color } = props

  return (
    <View style={[styles.cardStyles, style]}>
      <Pressable
        android_ripple={{ color: '#ccc' }}
        style={({ pressed }) => [
          styles.pressableStyles,
          { backgroundColor: color },
          pressed ? styles.pressed : null,
        ]}
        onPress={handlePress}
      >
        {children}
      </Pressable>
    </View>
  )
}

export default PressableCard

const styles = StyleSheet.create({
  pressableStyles: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  cardStyles: {
    borderRadius: 12,
    ...BOX_SHADOW_STYLES,
  },
  ...PRESSED_OPACITY_EFFECT_FOR_IOS,
})
