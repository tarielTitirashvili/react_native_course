import React from 'react'
import ExpensesOutput from '../../components/expensesOutput'
import { DUMMY_EXPENSES } from '../../constants/dummyData'
import { StyleSheet, View } from 'react-native'

const AllExpenses = () => {
  const handlePressExpense = (id) => {
    navigate('ManageExpense', {
      expenseId: id,
    })
  }
  return (
    <View style={styles.containerStyles}>
      <ExpensesOutput
        expenses={DUMMY_EXPENSES}
        handlePressExpense={handlePressExpense}
      />
    </View>
  )
}

export default AllExpenses

const styles = StyleSheet.create({
  containerStyles: {
    flex: 1,
    marginVertical: 16,
  },
})
