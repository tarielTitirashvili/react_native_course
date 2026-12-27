import { StyleSheet, View } from 'react-native'
// import { LinearGradient } from 'expo-linear-gradient'
// import { COLORS } from '../../constants/colors'
import { DUMMY_EXPENSES } from '../../constants/dummyData'
import ExpensesOutput from '../../components/expensesOutput'
import { useNavigation } from '@react-navigation/native'
import { expensesSelector } from '../../redux/expense/selectors'
import { useSelector } from 'react-redux'
import { useMemo } from 'react'

const RecentExpenses = () => {
  const { navigate } = useNavigation()
  const expenses = useSelector(expensesSelector)
  const handlePressExpense = (id) => {
    navigate('ManageExpense', {
      expenseId: id,
    })
  }

  const recentExpenses = useMemo(() => {
    const twoWeekAgo = Date.now() - 14 * 24 * 60 * 60 * 1000

    return expenses
      .map((expense) => ({
        ...expense,
        date: new Date(expense.date),
      }))
      .filter((expense) => expense.date.getTime() >= twoWeekAgo)
  }, [expenses])

  return (
    <View style={styles.containerStyles}>
      {/* <LinearGradient
        colors={[COLORS.pinkFire, COLORS.fireLight, COLORS.fire]}
        style={styles.containerStyles}
      > */}
      <ExpensesOutput
        expenses={recentExpenses}
        handlePressExpense={handlePressExpense}
        expensesPeriod="Last 14 Days"
      />
      {/* </LinearGradient> */}
    </View>
  )
}

export default RecentExpenses

const styles = StyleSheet.create({
  containerStyles: {
    flex: 1,
    marginVertical: 16,
  },
})
