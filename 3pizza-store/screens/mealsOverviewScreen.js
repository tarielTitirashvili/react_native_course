import { StyleSheet, View, FlatList } from 'react-native'
import { MEALS } from '../data/dummyDate'
import { useNavigation, useRoute } from '@react-navigation/native'
import MealItem from '../components/mealItem'
import { useEffect } from 'react'
import HeaderTitle from '../components/headerTitle'

const MealsOverviewScreen = () => {
  const { setOptions } = useNavigation()
  const route = useRoute()

  const categoryMeals = MEALS.filter((meal) =>
    meal.categoryIds.includes(route.params.categoryId),
  )

  useEffect(() => {
    setOptions({
      headerTitle: () => {
        return <HeaderTitle categoryId={route.params.categoryId} />
      },
    })
  }, [])

  return (
    <View>
      <FlatList
        data={categoryMeals}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => <MealItem {...itemData.item} />}
      />
    </View>
  )
}

export default MealsOverviewScreen

const styles = StyleSheet.create({})
