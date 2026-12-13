import { useRoute } from '@react-navigation/native'
import { Image, StyleSheet, Text, View } from 'react-native'
import { MEALS } from '../data/dummyDate'

const MealDetails = () => {
  const route = useRoute()
  const selectedMeal = MEALS.find((meal) => meal.id === route.params.mealId)
  console.log(selectedMeal)
  return (
    <View style={styles.containerStyles}>
      <Image
        style={styles.imageStyles}
        source={{ url: selectedMeal.imageUrl }}
      />
      <Text>{selectedMeal.title}</Text>
    </View>
  )
}

export default MealDetails

const styles = StyleSheet.create({
  containerStyles:{
    paddingHorizontal: 12,
    marginVertical: 12,
    alignItems: 'center'
  },
  imageStyles: {
    width: '90%',
    minHeight: 180,
    borderRadius: 8
  },
})
