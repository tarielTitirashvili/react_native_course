import { StyleSheet, Text, View } from 'react-native'
import ExpensesSummary from './expensesSummary'
import ExpensesList from './expensesList'

const ExpensesOutput = (props) => {
  const { expenses, expensesPeriod, handlePressExpense, fallbackText = 'No Expenses Recorded!' } = props

  const totalAmount = expenses.reduce((sum, expense) => {
    return sum + expense.amount
  }, 0)

  let content = <Text style={styles.emptyTextStyles}>{fallbackText}</Text>

  if(expenses.length > 0){
    content = <ExpensesList expenses={expenses} handlePressExpense={handlePressExpense} />
  }

  return (
    <View style={styles.container}>
      <ExpensesSummary
        expensesPeriod={expensesPeriod}
        totalAmount={totalAmount}
      />
      {content}
    </View>
  )
}

export default ExpensesOutput

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    paddingBottom: 24
  },
  emptyTextStyles: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingTop: 36
  }
})
