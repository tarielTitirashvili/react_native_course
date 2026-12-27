import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { COLORS } from '../../constants/colors'
import {
  BOX_SHADOW_STYLES,
  PRESSED_OPACITY_EFFECT_FOR_IOS,
} from '../../constants/effects'
import { formatDate } from '../../utils/date'

const ExpenseItem = (props) => {
  const { id, description, date, amount, handlePressExpense } = props

  const localeHandlePress = () => {
    handlePressExpense(id)
  }

  return (
    <Pressable
      style={({ pressed }) => {
        return pressed ? styles.pressed : null
      }}
      android_ripple={{ color: COLORS.fireLight }}
      onPress={localeHandlePress}
    >
      <View style={styles.itemContainer}>
        <View>
          <Text>{description}</Text>
          <Text>{formatDate(new Date(date))}</Text>
        </View>
        <View>
          <Text style={styles.amountStyles}>${amount.toFixed(2)}</Text>
        </View>
      </View>
    </Pressable>
  )
}

export default ExpenseItem

const styles = StyleSheet.create({
  itemContainer: {
    padding: 12,
    backgroundColor: COLORS.white,
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...BOX_SHADOW_STYLES,
  },
  amountStyles: {
    fontWeight: 'bold',
  },
  ...PRESSED_OPACITY_EFFECT_FOR_IOS,
})
