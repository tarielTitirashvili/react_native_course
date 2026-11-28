import { Trash } from 'lucide-react-native'
import React from 'react'
import { StyleSheet, Text, Pressable, View } from 'react-native'

const GoalItem = (props) => {
  const { title, handleDelete, identifier } = props
  return (
    <View style={styles.goalItemContainer}>
      <Text style={styles.textStyles}>
        Tariel's Goal is {title}!
      </Text>
      <Pressable>
        <Trash width={18} stroke={'gray'} onPress={()=> handleDelete(identifier)} />
      </Pressable>
    </View>
  )
}

export default GoalItem

const styles = StyleSheet.create({
  goalItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    margin: 15,
    borderWidth: 2,
    borderColor: 'lightblue',
    backgroundColor: 'yellow',
    borderRadius: 12,
  },
  textStyles:{
    paddingTop: 4,
    textAlign: 'center'
  },
})
