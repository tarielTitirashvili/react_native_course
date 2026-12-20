import React from 'react'
import { FlatList, Text } from 'react-native'
import ExpenseItem from './expenseItem'

const ExpensesList = (props) => {
  const { expenses, handlePressExpense } = props
  return (
    <FlatList
      data={expenses}
      renderItem={(itemData) => {
        return (
          <ExpenseItem
            {...itemData.item}
            handlePressExpense={handlePressExpense}
          />
        )
      }}
      keyExtractor={(expense) => expense.id}
    />
  )
}

export default ExpensesList
