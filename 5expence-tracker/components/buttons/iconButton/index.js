import { MaterialCommunityIcons } from '@expo/vector-icons'
import { COLORS } from '../../../constants/colors'
import { Pressable, StyleSheet } from 'react-native'
import { PRESSED_OPACITY_EFFECT_FOR_IOS } from '../../../constants/effects'

const IconButton = (props) => {
  const { name, size = 36, handlePress, color = COLORS.fireLight } = props

  return (
    <Pressable
      style={({ pressed }) => {
        return pressed ? styles.pressed : ''
      }}
      android_ripple={{ color: COLORS.grayLight }}
      onPress={handlePress}
    >
      <MaterialCommunityIcons name={name} size={size} color={color} />
    </Pressable>
  )
}

export default IconButton

const styles = StyleSheet.create({
  ...PRESSED_OPACITY_EFFECT_FOR_IOS,
})
