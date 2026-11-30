import { Pressable, StyleSheet, Text, View } from 'react-native'

const PrimaryButton = (props) => {
  const { children, handlePress } = props
  return (
    <View style={styles.buttonOuterContainerStyles}>
      <Pressable onPress={handlePress} style={styles.buttonInnerContainerStyles} android_ripple={{ color: '#640233' }}>
        <Text style={styles.buttonTextStyles}>{children}</Text>
      </Pressable>
    </View>
  )
}

export default PrimaryButton

const styles = StyleSheet.create({
  buttonOuterContainerStyles: {
    backgroundColor: '#72063c',
    borderRadius: 28,
    elevation: 2,
    overflow: 'hidden'
  },
  buttonInnerContainerStyles:{
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 28
  },
  buttonTextStyles: {
    color: '#FFF',
    textAlign: 'center',
  },
})
