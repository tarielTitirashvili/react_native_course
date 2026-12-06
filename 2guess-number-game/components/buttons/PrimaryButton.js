import { Pressable, StyleSheet, Text, View } from 'react-native'
import { COLORS } from '../../constant/colors'

const PrimaryButton = (props) => {
  const { children, handlePress } = props
  return (
    <View style={styles.buttonOuterContainerStyles}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerContainerStyles, styles.pressed]
            : styles.buttonInnerContainerStyles
        }
        android_ripple={{ color: COLORS.primary500 }}
      >
        <Text style={styles.buttonTextStyles}>{children}</Text>
      </Pressable>
    </View>
  )
}

export default PrimaryButton

const styles = StyleSheet.create({
  buttonOuterContainerStyles: {
    backgroundColor: COLORS.primary600,
    borderRadius: 28,
    elevation: 2,
    overflow: 'hidden',
  },
  buttonInnerContainerStyles: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 28,
  },
  buttonTextStyles: {
    color: '#FFF',
    textAlign: 'center',
    fontFamily: 'open-sans'
  },
  pressed: {
    //! for ios but will run on android too
    opacity: 0.5,
  },
})
