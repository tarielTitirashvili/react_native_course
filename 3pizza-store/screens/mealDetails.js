import { useNavigation, useRoute } from '@react-navigation/native'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { MEALS } from '../data/dummyDate'
import { useLayoutEffect } from 'react'
import IconButton from '../components/IconButton'
// import { useContext } from 'react'
// import { FavoritesContext } from '../store/context/favorites-context'
import { addFavorite, removeFavorite } from '../store/redux/favorites'
import { useDispatch, useSelector } from 'react-redux'

const MealDetails = () => {
  const { setOptions } = useNavigation()
  const route = useRoute()
  const selectedMeal = MEALS.find((meal) => meal.id === route.params.mealId)
  const dispatch = useDispatch()
  const ids = useSelector((state) => state.favorites.ids)
  // const { ids, addFavorite, removeFavorite } = useContext(FavoritesContext)

  const isFavorite = ids.includes(selectedMeal.id)

  const handleSavePress = () => {
    if (isFavorite) {
      // removeFavorite(selectedMeal.id)
      dispatch(removeFavorite({ id: selectedMeal.id }))
    } else {
      // addFavorite(selectedMeal.id)
      dispatch(addFavorite({ id: selectedMeal.id }))
    }
  }

  useLayoutEffect(() => {
    setOptions({
      title: 'Meal Details',
      headerRight: () => {
        return (
          <IconButton
            name="star"
            color={isFavorite ? '#ffcc00' : '#03678b'}
            handlePress={handleSavePress}
          />
        )
      },
    })
  }, [isFavorite])

  if (!selectedMeal) {
    return <Text>Meal not found</Text>
  }

  return (
    <ScrollView contentContainerStyle={styles.containerStyles}>
      <Image
        style={styles.imageStyles}
        source={{ uri: selectedMeal.imageUrl }}
      />
      <Text style={styles.primaryTitleStyles}>{selectedMeal.title}</Text>
      <View style={styles.detailsContainer}>
        <Text style={styles.detailStyles}>{selectedMeal.duration}m</Text>
        <Text style={styles.detailStyles}>
          {selectedMeal.complexity.toUpperCase()}
        </Text>
        <Text style={styles.detailStyles}>
          {selectedMeal.affordability.toUpperCase()}
        </Text>
      </View>
      <View style={styles.sectionContainer}>
        <Text style={styles.secondaryTitleStyles}>Ingredients</Text>
      </View>
      {selectedMeal.ingredients.map((ingredient) => (
        <View key={ingredient} style={styles.ingredientStyles}>
          <Text>{ingredient}</Text>
        </View>
      ))}
      <View style={styles.sectionContainer}>
        <Text style={styles.secondaryTitleStyles}>Steps</Text>
      </View>
      {selectedMeal.steps.map((step) => (
        <View key={step} style={styles.ingredientStyles}>
          <Text>{step}</Text>
        </View>
      ))}
      <View style={styles.emptyGap}></View>
    </ScrollView>
  )
}

export default MealDetails

const styles = StyleSheet.create({
  containerStyles: {
    paddingHorizontal: 12,
    marginVertical: 12,
    alignItems: 'center',
    flexGrow: 1,
  },
  imageStyles: {
    width: '100%',
    minHeight: 280,
    borderRadius: 8,
  },
  detailsContainer: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
  },
  detailStyles: {
    fontSize: 12,
  },
  primaryTitleStyles: {
    fontWeight: 'bold',
    fontSize: 24,
  },
  secondaryTitleStyles: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  sectionContainer: {
    borderBottomWidth: 2,
    padding: 12,
    marginVertical: 12,
    alignItems: 'center',
    width: '80%',
    borderColor: '#FFF',
  },
  ingredientStyles: {
    borderRadius: 12,
    backgroundColor: '#fff',
    width: '50%',
    alignItems: 'center',
    marginBottom: 8,
    padding: 6,
  },
  emptyGap: {
    height: 36,
  },
})
