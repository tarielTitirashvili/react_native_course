import React from 'react'
import ExpensesOutput from '../../components/expensesOutput'
import { DUMMY_EXPENSES } from '../../constants/dummyData'
import { StyleSheet, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import { expensesSelector } from '../../redux/expense/selectors'

const AllExpenses = () => {
  const navigation = useNavigation()

  const expenses = useSelector(expensesSelector)
  const handlePressExpense = (id) => {
    navigation.navigate('ManageExpense', {
      expenseId: id,
    })
  }
  return (
    <View style={styles.containerStyles}>
      <ExpensesOutput
        expenses={expenses}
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
