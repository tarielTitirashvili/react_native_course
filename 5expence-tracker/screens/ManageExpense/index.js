import { StyleSheet, Text, View } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useLayoutEffect } from 'react'
import { COLORS } from '../../constants/colors'
import IconButton from '../../components/buttons/iconButton'
import PrimaryButton from '../../components/buttons/primaryButton/Button'
import { useDispatch, useSelector } from 'react-redux'
import {
  addExpense,
  deleteExpense,
  updateExpense,
} from '../../redux/expense/expenseSlice'
import { expensesSelector } from '../../redux/expense/selectors'

const ManageExpense = () => {
  const navigation = useNavigation()
  const expenses = useSelector(expensesSelector)
  const dispatch = useDispatch()

  const route = useRoute()
  const expenseId = route.params?.expenseId
  const isEditing = !!expenseId

  const clickedExpense = expenses.find((expense) => expense.id === expenseId)

  useLayoutEffect(() => {
    if (isEditing) {
      navigation.setOptions({
        title: 'Edit Expense',
      })
    }
  }, [isEditing])

  const handlePressCancel = () => {
    navigation.goBack()
  }
  const handleDeletePress = () => {
    dispatch(deleteExpense({ id: expenseId }))
    navigation.goBack()
  }
  const handlePressAddSave = () => {
    if (isEditing) {
      dispatch(
        updateExpense({
          id: clickedExpense.id,
          description: 'Tariel',
          amount: clickedExpense.amount,
          date: clickedExpense.date,
        }),
      )
    } else {
      dispatch(
        addExpense({
          id: 'tariel',
          description: 'Tariels Cool sanGlaces',
          amount: 399.99,
          date: new Date('2026-12-19').toISOString(),
        }),
      )
    }
    navigation.goBack()
  }

  return (
    <View>
      <View>
        <Text>
          {clickedExpense?.description ? clickedExpense.description : ''}
        </Text>
      </View>
      <View style={styles.buttonsContainer}>
        <PrimaryButton
          buttonContainerStyles={{ width: '50%' }}
          handlePress={handlePressAddSave}
        >
          {isEditing ? 'Update' : 'Add'}
        </PrimaryButton>
        <PrimaryButton
          buttonContainerStyles={{ width: '50%' }}
          isCancel
          handlePress={handlePressCancel}
        >
          Cancel
        </PrimaryButton>
      </View>
      {isEditing && (
        <View style={styles.deleteButtonContainer}>
          <IconButton
            name="trash-can"
            color={COLORS.red}
            handlePress={handleDeletePress}
          />
        </View>
      )}
    </View>
  )
}

export default ManageExpense

const styles = StyleSheet.create({
  buttonsContainer: {
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    flexDirection: 'row',
    width: '100%',
  },
  deleteButtonContainer: {
    borderTopColor: COLORS.fire,
    borderTopWidth: 2,
    marginHorizontal: 12,
    padding: 8,
    alignItems: 'center',
  },
})
