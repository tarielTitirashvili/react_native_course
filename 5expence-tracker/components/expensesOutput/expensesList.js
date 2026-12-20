import React from 'react'
import { FlatList, Text } from 'react-native'
import ExpenseItem from './expenseItem'

const ExpensesList = (props) => {
  const { expenses } = props
  return (
    <FlatList
      data={expenses}
      renderItem={(itemData) => {
        return <ExpenseItem {...itemData.item} />
      }}
      keyExtractor={(expense) => expense.id}
    />
  )
}

export default ExpensesList
