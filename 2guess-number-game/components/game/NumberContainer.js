import React from 'react'
import { View, StyleSheet } from 'react-native'
import { COLORS } from '../../constant/colors'
import PrimaryTitle from '../texts/titles/PrimaryTitle'

const NumberContainer = (props) => {
  const { children } = props
  return (
    <View style={styles.container}>
      <PrimaryTitle style={styles.numberStyles}>{children}</PrimaryTitle>
    </View>
  )
}

export default NumberContainer

const styles = StyleSheet.create({
  container: {
    borderWidth: 4,
    borderColor: COLORS.accent500,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24
  },
  numberStyles:{
    fontSize: 32
  }
})