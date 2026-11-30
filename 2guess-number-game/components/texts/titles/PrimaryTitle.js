import React from 'react'
import { StyleSheet, Text } from 'react-native'

const PrimaryTitle = (props) => {
  const { children } = props
  return <Text style={styles.primaryTextStyles}>{children}</Text>
}

export default PrimaryTitle

const styles = StyleSheet.create({
  primaryTextStyles: {
    color: '#ddb52f',
    fontWeight: '500',
    fontSize: 22,
  },
})
