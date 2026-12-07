import { StyleSheet, Text, View, FlatList } from 'react-native'
import { MEALS } from '../data/dummyDate'
import { useNavigation, useRoute } from '@react-navigation/native'
import MealItem from '../components/mealItem'

const MealsOverviewScreen = () => {
  const { navigate } = useNavigation()
  const route = useRoute()

  const categoryMeals = MEALS.filter((meal) =>
    meal.categoryIds.includes(route.params.categoryId),
  )

  return (
    <View>
      <FlatList
        data={categoryMeals}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => <MealItem item={itemData.item} />}
      />
    </View>
  )
}

export default MealsOverviewScreen

const styles = StyleSheet.create({})
