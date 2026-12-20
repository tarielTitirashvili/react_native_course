import { StyleSheet, View } from 'react-native'
// import { LinearGradient } from 'expo-linear-gradient'
// import { COLORS } from '../../constants/colors'
import { DUMMY_EXPENSES } from '../../constants/dummyData'
import ExpensesOutput from '../../components/expensesOutput'

const RecentExpenses = () => {
  return (
    <View style={styles.containerStyles}>
      {/* <LinearGradient
        colors={[COLORS.pinkFire, COLORS.fireLight, COLORS.fire]}
        style={styles.containerStyles}
      > */}
        <ExpensesOutput expenses={DUMMY_EXPENSES} expensesPeriod="Last 7 Days" />
      {/* </LinearGradient> */}
    </View>
  )
}

export default RecentExpenses

const styles = StyleSheet.create({
  containerStyles: {
    flex: 1,
    marginVertical: 16,
    marginHorizontal: 12
  },
  
})
