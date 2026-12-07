import { Pressable, View, StyleSheet, Platform } from 'react-native'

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
    overflow: Platform.select({ android: 'hidden', ios: 'visible' }),
    borderRadius: 12,
    // elevation: 4,
    shadowColor: 'black',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  pressed: {
    //! for ios but will run on android too
    opacity: 0.5,
  },
})
