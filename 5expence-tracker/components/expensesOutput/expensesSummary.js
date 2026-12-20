import { StyleSheet, Text, View } from 'react-native'
import { COLORS } from '../../constants/colors'

const ExpensesSummary = (props) => {
  const { expensesPeriod, totalAmount } = props
  return (
    <View style={styles.container}>
      <Text style={styles.textStyles}>
        {expensesPeriod ? expensesPeriod : 'Total:'}
      </Text>
      <Text style={styles.textStyles}> ${totalAmount.toFixed(2)}</Text>
    </View>
  )
}

export default ExpensesSummary

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginHorizontal: 12,
    marginBottom: 12,
    backgroundColor: COLORS.pinkLight,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textStyles: {
    fontWeight: 'bold',
  },
})
