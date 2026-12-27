import { Pressable, StyleSheet, Text, View } from 'react-native'
import { PRESSED_OPACITY_EFFECT_FOR_IOS } from '../../../constants/effects'
import { COLORS } from '../../../constants/colors'

const PrimaryButton = (props) => {
  const { children, handlePress, isCancel, buttonContainerStyles } = props
  return (
    <View
      style={[
        styles.buttonOuterContainerStyles,
        isCancel ? styles.cancelStyles : null,
        buttonContainerStyles ? buttonContainerStyles : null,
      ]}
    >
      <Pressable
        onPress={handlePress}
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerContainerStyles, styles.pressed]
            : styles.buttonInnerContainerStyles
        }
        android_ripple={{ color: COLORS.primary500 }}
      >
        <Text
          style={[
            styles.buttonTextStyles,
            isCancel ? styles.cancelButtonText : null,
          ]}
        >
          {children}
        </Text>
      </Pressable>
    </View>
  )
}

export default PrimaryButton

const styles = StyleSheet.create({
  buttonOuterContainerStyles: {
    backgroundColor: COLORS.green,
    borderRadius: 16,
    elevation: 2,
    overflow: 'hidden',
  },
  cancelStyles: {
    backgroundColor: COLORS.white,
    color: COLORS.black,
    borderWidth: 2,
    borderColor: COLORS.fireLight,
  },
  buttonInnerContainerStyles: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 16,
  },
  buttonTextStyles: {
    color: '#FFF',
    textAlign: 'center',
    fontFamily: 'open-sans',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButtonText: {
    color: COLORS.black,
  },
  ...PRESSED_OPACITY_EFFECT_FOR_IOS,
})
