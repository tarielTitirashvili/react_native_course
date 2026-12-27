import { StyleSheet, View } from 'react-native'
import ExpensesSummary from './expensesSummary'
import ExpensesList from './expensesList'

const ExpensesOutput = (props) => {
  const { expenses, expensesPeriod, handlePressExpense } = props

  const totalAmount = expenses.reduce((sum, expense) => {
    return sum + expense.amount
  }, 0)

  return (
    <View style={styles.container}>
      <ExpensesSummary
        expensesPeriod={expensesPeriod}
        totalAmount={totalAmount}
      />
      <ExpensesList expenses={expenses} handlePressExpense={handlePressExpense} />
    </View>
  )
}

export default ExpensesOutput

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    paddingBottom: 24
  },
})
