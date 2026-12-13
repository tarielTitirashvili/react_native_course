import React from 'react'
import { CATEGORIES } from '../../data/dummyDate'
import { Text, View } from 'react-native'

const HeaderTitle = (props) => {
  const { categoryId } = props
  const activeCategory = CATEGORIES.find(
    (category) => category.id === categoryId,
  )
  return (
    <View>
      <Text>{activeCategory.title}</Text>
    </View>
  )
}

export default HeaderTitle
