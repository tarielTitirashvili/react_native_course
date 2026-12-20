import { Button, Text, View } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useLayoutEffect } from 'react'

const ManageExpense = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const expenseId = route.params?.expenseId
  const isEditing = !!expenseId

  useLayoutEffect(()=>{
    if(isEditing){
      navigation.setOptions({
        title: 'Edit Expense'
      })
    }
  },[isEditing])

  const handleBackPress = () => {
    navigation.navigate('ExpensesOverview')
  }

  return (
    <View>
      <Text>ManageExpense</Text>
      <Button title="Back" onPress={handleBackPress} />
      <Button title="Back" onPress={handleBackPress} />
      <Button title="Back" onPress={handleBackPress} />
      <Button title="Back" onPress={handleBackPress} />
    </View>
  )
}

export default ManageExpense
