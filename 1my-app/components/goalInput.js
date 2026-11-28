import React, { useState } from 'react'
import { Button, StyleSheet, TextInput, View } from 'react-native'

const GoalInput = (props) => {
  const { handlePressAddGoal } = props
  const [goal, setGoal] = useState('')

  const handleTextInput = (text) => setGoal(text)

  const addGoalHandler = () =>{
    handlePressAddGoal(goal)
    setGoal('')
  }

  return (
    <View style={styles.textWrapperStyles}>
      <TextInput
        style={styles.inputStyles}
        placeholder="enter goal"
        onChangeText={handleTextInput}
        value={goal}
      />
      <Button onPress={addGoalHandler} title="Add Goal" />
    </View>
  )
}

export default GoalInput

const styles = StyleSheet.create({
  textWrapperStyles: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  inputStyles: {
    borderWidth: 2,
    borderColor: 'lightblue',
    borderRadius: 12,
    padding: 12,
    width: '75%',
  },
})
