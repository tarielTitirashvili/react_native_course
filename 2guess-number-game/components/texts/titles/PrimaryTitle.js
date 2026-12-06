import React from 'react'
import { StyleSheet, Text } from 'react-native'
import { COLORS } from '../../../constant/colors'

const PrimaryTitle = (props) => {
  const { children, style = {} } = props
  return <Text style={[styles.primaryTextStyles, style]}>{children}</Text>
}

export default PrimaryTitle

const styles = StyleSheet.create({
  primaryTextStyles: {
    color: COLORS.accent500,
    fontWeight: '500',
    fontSize: 22,
    fontFamily: 'open-sans-bold'
  },
})
