// import React, { useContext } from 'react'
import { View, FlatList, StyleSheet, Text } from 'react-native'
import { MEALS } from '../data/dummyDate'
// import { FavoritesContext } from '../store/context/favorites-context'
import MealItem from '../components/mealItem'
import { useSelector } from 'react-redux'

const FavoritesScreen = () => {
  // const { ids } = useContext(FavoritesContext)
  const ids = useSelector((state) => state.favorites.ids)

  const favoriteMeals = MEALS.filter((meal) => ids.includes(meal.id))

  const handlePress = (mealId) => {
    navigate('MealDetails', {
      mealId,
    })
  }

  if (favoriteMeals.length === 0) {
    return (
      <View style={styles.emptyScreenContainer}>
        <Text style={styles.emptyTextStyles}>No Favorite Meals yet!</Text>
      </View>
    )
  }

  return (
    <View>
      <FlatList
        data={favoriteMeals}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => (
          <MealItem {...itemData.item} handlePress={handlePress} />
        )}
      />
    </View>
  )
}

export default FavoritesScreen

const styles = StyleSheet.create({
  emptyScreenContainer: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  },
  emptyTextStyles: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
})
