import { Pressable, StyleSheet, Text, View } from 'react-native'
import { COLORS } from '../../../constants/colors'

const PrimaryButton = (props) => {
  const { children, handlePress, isCancel, buttonContainerStyles } = props
  return (
    <View
      style={[
        styles.buttonOuterContainerStyles,
        isCancel ? styles.cancelStyles : { borderWidth: 0 },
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
    borderRadius: 12,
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
    borderRadius: 12,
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
})
