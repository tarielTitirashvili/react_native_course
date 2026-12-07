import {
  Alert,
  Dimensions,
  StyleSheet,
  TextInput,
  useWindowDimensions,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import PrimaryTitle from '../components/texts/titles/PrimaryTitle'
import { useState } from 'react'
import { GAME_SCREENS } from '../screens'
import { COLORS } from '../constant/colors'
import InfoCard from '../components/cards/infoCard'

const deviceParams = Dimensions.get('window')

const StartGameScreen = (props) => {
  const { handleChangeScreen, handleSaveUserSelectedNumber } = props
  const [enteredNumber, setEnteredNumber] = useState('')

  const { height } = useWindowDimensions()
  const containerGap = height > 450 ? 24 : 12
  const containerMarginTop = height > 450 ? 32 : 8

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
  console.log(Platform.constants)
  return (
    <KeyboardAvoidingView behavior='height'>
      <View
        style={[
          styles.screenContainer,
          { gap: containerGap, marginTop: containerMarginTop },
        ]}
      >
        <PrimaryTitle style={styles.titleStyles}>Guess my number</PrimaryTitle>
        <InfoCard>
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
              <PrimaryButton handlePress={handleResetInput}>
                Reset
              </PrimaryButton>
            </View>
            <View style={styles.buttonContainer}>
              <PrimaryButton handlePress={handlePressConfirm}>
                Confirm
              </PrimaryButton>
            </View>
          </View>
        </InfoCard>
      </View>
    </KeyboardAvoidingView>
  )
}

export default StartGameScreen

const styles = StyleSheet.create({
  screenContainer: {
    alignItems: 'center',
  },
  titleStyles: {
    borderWidth: Platform.OS === 'ios' ? 4 : 2,
    borderColor: Platform.select({ios: COLORS.neutral100, android: COLORS.accent500}),
    borderRadius: 12,
    padding: 8,
    width: '70%',
    textAlign: 'center',
    color: COLORS.neutral100,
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
