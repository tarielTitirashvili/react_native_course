import { Pressable, Text, View } from 'react-native'

const MealItem = (props) => {
  const { item } = props
  return (
    <View>
      <Pressable>
        <Text>{item.title}</Text>
      </Pressable>
    </View>
  )
}

export default MealItem
