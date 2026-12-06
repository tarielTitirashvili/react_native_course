import React from 'react'
import { StyleSheet, View } from 'react-native'
import { COLORS } from '../../constant/colors'

const InfoCard = (props) => {
  const { children, style } = props
  return <View style={{ ...styles.cardContainer, ...style }}>{children}</View>
}

export default InfoCard

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: COLORS.primary800,
    elevation: 8,
    shadowColor: 'red',
    shadowOffset: { width: 6, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.3,
  },
})
