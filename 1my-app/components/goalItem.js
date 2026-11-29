import React from 'react'
import { Trash } from 'lucide-react-native'
import { StyleSheet, Text, Pressable, View } from 'react-native'

const GoalItem = (props) => {
  const { item, handleDelete, handleComplete } = props

  const containerStyles = item.completed
    ? { ...styles.goalItemContainer, ...styles.completed }
    : styles.goalItemContainer

  return (
    <View style={containerStyles}>
      <Pressable
        onPress={handleComplete.bind(this, item.key)}
        style={({ pressed }) => {
          return pressed
            ? { ...styles.goalItem, ...styles.Pressed }
            : styles.goalItem
        }}
        android_ripple={{ color: 'lightgray' }}
      >
        <Text style={styles.textStyles}>Tariel's Goal is {item.title}!</Text>
        <Pressable style={styles.trashStyles}>
          <Trash
            width={18}
            stroke={'gray'}
            onPress={handleDelete.bind(this, item.key)}
          />
        </Pressable>
      </Pressable>
    </View>
  )
}

export default GoalItem

const styles = StyleSheet.create({
  goalItemContainer: {
    borderRadius: 12,
    margin: 12,
    borderWidth: 2,
    borderColor: 'lightblue',
    backgroundColor: 'yellow',
    paddingVertical: 4
  },
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  textStyles: {
    paddingVertical: 6,
    paddingLeft: 12,
    paddingRight: 6,
    paddingTop: 4,
    textAlign: 'center',
  },
  Pressed: {
    opacity: 0.5,
  },
  completed: {
    backgroundColor: 'lightgreen',
  },
  trashStyles: {
    paddingRight: 12,
    paddingTop: 3,
  },
})
