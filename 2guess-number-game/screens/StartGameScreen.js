import { Alert, StyleSheet, TextInput, View } from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import PrimaryTitle from '../components/texts/titles/PrimaryTitle'
import { useState } from 'react'
import { GAME_SCREENS } from '../screens'
import { COLORS } from '../constant/colors'

const StartGameScreen = (props) => {
  const {
    handleChangeScreen,
    handleSaveUserSelectedNumber,
  } = props
  const [enteredNumber, setEnteredNumber] = useState('')

  const handleChangeText = (text) => {
    setEnteredNumber(text)
  }

  const handleResetInput = () => {
    handleChangeText('')
  }

  const showAlert = () =>
    Alert.alert('Invalid number!', 'Enter number Between 0 to 99', [
      {
        text: 'Okay',
        onPress: () => handleResetInput(''),
        style: 'destructive',
      },
    ])

  const handlePressConfirm = () => {
    const enteredNumberNum = parseInt(enteredNumber)

    if (
      isNaN(enteredNumberNum) ||
      enteredNumberNum < 0 ||
      enteredNumberNum > 99
    ) {
      showAlert()
      return
    }
    handleChangeScreen(GAME_SCREENS.GameScreen)
    handleSaveUserSelectedNumber(enteredNumberNum)
  }

  return (
    <View style={styles.inputContainer}>
      <View style={styles.inputContainerStyles}>
        <PrimaryTitle>Enter a Number</PrimaryTitle>
        <TextInput
          style={styles.textInputStyles}
          keyboardType="numeric"
          maxLength={2}
          value={enteredNumber}
          onChangeText={handleChangeText}
          autoCorrect={false}
        />
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.buttonContainer}>
          <PrimaryButton handlePress={handleResetInput}>Reset</PrimaryButton>
        </View>
        <View style={styles.buttonContainer}>
          <PrimaryButton handlePress={handlePressConfirm}>
            Confirm
          </PrimaryButton>
        </View>
      </View>
    </View>
  )
}

export default StartGameScreen

const styles = StyleSheet.create({
  inputContainer: {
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
  textInputStyles: {
    height: 70,
    width: 50,
    fontSize: 32,
    textAlign: 'center',
    borderBottomColor: COLORS.accent500,
    borderBottomWidth: 2,
    color: COLORS.accent500,
    marginVertical: 8,
    fontWeight: 'bold',
  },
  inputContainerStyles: {
    alignItems: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonContainer: {
    width: '50%',
  },
})
