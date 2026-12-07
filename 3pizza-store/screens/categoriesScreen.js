import PressableCard from '../components/cards/pressableCard'
import { CATEGORIES } from '../data/dummyDate'
import {
  FlatList,
  StyleSheet,
  View,
  Text,
  useWindowDimensions,
} from 'react-native'

const CategoriesScreen = (props) => {
  const { navigation } = props
  const { width } = useWindowDimensions()
  const widthAndHeight = width / (width > 550 ? 4 : 2.5)
  const columnsNumber = width > 550 ? 3 : 2

  return (
    // <View style={{height: '100%'}}>
    <FlatList
      data={CATEGORIES}
      key={columnsNumber}
      numColumns={columnsNumber}
      contentContainerStyle={styles.screenContainer}
      keyExtractor={(item) => item.id}
      renderItem={(itemData) => {
        const cardStyles = {
          // backgroundColor: itemData.item.color,
          width: widthAndHeight,
          height: widthAndHeight,
          marginHorizontal: 12,
        }
        return (
          <PressableCard
            handlePress={() => navigation.navigate('MealsOverview', {
              categoryId: itemData.item.id
            })}
            style={cardStyles}
            color={itemData.item.color}
          >
            <Text>{itemData.item.title}</Text>
          </PressableCard>
        )
      }}
    />
    // </View>
  )
}

export default CategoriesScreen

const styles = StyleSheet.create({
  screenContainer: {
    padding: 12,
    gap: 12,
  },
})
