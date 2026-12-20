import React from 'react'
import ExpensesOutput from '../../components/expensesOutput'
import { DUMMY_EXPENSES } from '../../constants/dummyData'
import { StyleSheet, View } from 'react-native'

const AllExpenses = () => {
  return <View style={styles.containerStyles}>
    <ExpensesOutput expenses={DUMMY_EXPENSES} />
  </View>
}

export default AllExpenses

const styles = StyleSheet.create({
  containerStyles: {
    flex: 1,
    marginVertical: 16,
    marginHorizontal: 12
  },
  
})