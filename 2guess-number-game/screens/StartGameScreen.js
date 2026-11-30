import { StyleSheet, TextInput, View } from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'

const StartGameScreen = () => {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInputStyles}
        keyboardType="numeric"
        maxLength={2}
      />
      <View style={styles.buttonsContainer}>
        <PrimaryButton>Reset</PrimaryButton>
        <PrimaryButton>Confirm</PrimaryButton>
      </View>
    </View>
  )
}

export default StartGameScreen

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 60,
    marginHorizontal: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#4e0329',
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
    borderBottomColor: '#ddb52f',
    borderBottomWidth: 2,
    color: '#ddb52f',
    marginVertical: 8,
    fontWeight: 'bold',
  },
  buttonsContainer:{
    gap: 8
  }
})
