import { Goal } from 'lucide-react-native'
import React, { useState } from 'react'
import {
  StyleSheet,
  TextInput,
  View,
  Modal,
  Pressable,
  Text,
} from 'react-native'

const GoalInput = (props) => {
  const { visible, handlePressAddGoal, handleClose } = props
  const [goal, setGoal] = useState('')

  const handleTextInput = (text) => setGoal(text)

  const addGoalHandler = () => {
    handlePressAddGoal(goal)
    setGoal('')
    handleClose()
  }

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.addGoalContainer}>
        <View style={styles.goalIconContainer}>
          <Goal width={36} height={36} />
        </View>
        <View style={styles.textWrapperStyles}>
          <TextInput
            style={styles.inputStyles}
            placeholder="enter goal"
            onChangeText={handleTextInput}
            value={goal}
          />
        </View>
        <View style={styles.buttonsContainer}>
          <Pressable style={styles.buttonStyles} onPress={addGoalHandler}>
            <Text style={styles.buttonTextStyles}>Add Goal</Text>
          </Pressable>
          <Pressable
            style={{ ...styles.buttonStyles, ...styles.backButtonStyles }}
            onPress={handleClose}
          >
            <Text style={styles.buttonTextStyles}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}

export default GoalInput

const styles = StyleSheet.create({
  addGoalContainer: {
    paddingTop: 90,
  },
  goalIconContainer:{
    padding: 12,
    alignItems: 'center',
  },
  textWrapperStyles: {
    paddingHorizontal: 20,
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
    width: '100%',
  },
  buttonsContainer: {
    gap: 8,
    alignItems: 'center',
    paddingTop: 12,
  },
  buttonStyles: {
    backgroundColor: 'lightgreen',
    width: '80%',
    borderRadius: 12,
    padding: 12,
  },
  backButtonStyles: {
    backgroundColor: 'blue',
  },
  buttonTextStyles: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '600',
  },
})
