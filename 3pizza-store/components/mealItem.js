import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import {
  BOX_SHADOW_STYLES,
  PRESSED_OPACITY_EFFECT_FOR_IOS,
} from './sharedStyles/effectsConstants'

const MealItem = (props) => {
  const {
    id,
    title,
    imageUrl,
    duration,
    complexity,
    affordability,
    handlePress,
  } = props

  const handleLocalePress = () => handlePress(id)

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed ? styles.pressed : null,
      ]}
      onPress={handleLocalePress}
      android_ripple={{ color: '#ccc' }}
    >
      <View>
        <View>
          <Image style={styles.imageStyles} source={{ uri: imageUrl }} />
          <Text style={styles.title}>{title}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.detailStyles}>{duration}m</Text>
          <Text style={styles.detailStyles}>{complexity.toUpperCase()}</Text>
          <Text style={styles.detailStyles}>{affordability.toUpperCase()}</Text>
        </View>
      </View>
    </Pressable>
  )
}

export default MealItem

const styles = StyleSheet.create({
  container: {
    margin: 16,
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#fff',
    ...BOX_SHADOW_STYLES,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
    paddingVertical: 12,
  },
  imageStyles: {
    width: '100%',
    height: 200,
  },
  detailsContainer: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
  },
  detailStyles: {
    fontSize: 12,
  },
  ...PRESSED_OPACITY_EFFECT_FOR_IOS,
})
