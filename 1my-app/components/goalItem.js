import React from 'react'
import { Trash } from 'lucide-react-native'
import { StyleSheet, Text, Pressable, View } from 'react-native'

const GoalItem = (props) => {
  const { item, handleDelete } = props
  return (
    <View style={styles.goalItemContainer}>
      <Text style={styles.textStyles}>
        Tariel's Goal is {item.title}!
      </Text>
      <Pressable>
        <Trash width={18} stroke={'gray'} onPress={()=> handleDelete(item.key)} />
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
