import React from 'react'
import { View, StyleSheet, Dimensions } from 'react-native'
import { COLORS } from '../../constant/colors'
import PrimaryTitle from '../texts/titles/PrimaryTitle'

const deviceParams = Dimensions.get('window')

const NumberContainer = (props) => {
  const { children } = props
  console.log(deviceParams)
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
    paddingVertical: 12,
    paddingHorizontal: deviceParams.width > 400 ? 52 : 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24
  },
  numberStyles:{
    fontSize: deviceParams.width > 400 ? 36 : 28,
  }
})