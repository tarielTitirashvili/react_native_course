import { StyleSheet, View } from 'react-native'
// import { LinearGradient } from 'expo-linear-gradient'
// import { COLORS } from '../../constants/colors'
import { DUMMY_EXPENSES } from '../../constants/dummyData'
import ExpensesOutput from '../../components/expensesOutput'
import { useNavigation } from '@react-navigation/native'
import { expensesSelector } from '../../redux/expense/selectors'
import { useSelector } from 'react-redux'

const RecentExpenses = () => {
  const { navigate } = useNavigation()
  const expenses = useSelector(expensesSelector)
  const handlePressExpense = (id) => {
    navigate('ManageExpense', {
      expenseId: id
    })
  }

  return (
    <View style={styles.containerStyles}>
      {/* <LinearGradient
        colors={[COLORS.pinkFire, COLORS.fireLight, COLORS.fire]}
        style={styles.containerStyles}
      > */}
      <ExpensesOutput
        expenses={expenses}
        handlePressExpense={handlePressExpense}
        expensesPeriod="Last 7 Days"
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
