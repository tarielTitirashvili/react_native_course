import React from 'react'
import { FlatList, Text } from 'react-native'

const ExpensesList = (props) => {
  const { expenses } = props
  return (
    <FlatList
      data={expenses}
      renderItem={(itemData) => {
        return <Text>{itemData.item.description}</Text>
      }}
      keyExtractor={(expense) => expense.id}
    />
  )
}

export default ExpensesList
