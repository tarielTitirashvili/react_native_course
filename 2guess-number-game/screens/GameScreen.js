import { StyleSheet, Text, View } from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import { GAME_SCREENS } from '../constants'

const GameScreen = (props) => {
  const { userNumber, handleChangeScreen } = props
  const handlePressBack = () => {
    handleChangeScreen(GAME_SCREENS.StartGameScreen)
  }
  return (
    <View style={styles.gameContainer}>
      <Text>Opponent's Guess</Text>
      <Text>Guess</Text>
      <View>
        <Text>Higher or Lower</Text>
      </View>
      <PrimaryButton handlePress={handlePressBack}>back</PrimaryButton>
    </View>
  )
}

export default GameScreen

const styles = StyleSheet.create({
  gameContainer: {
    marginHorizontal: 12,
    padding: 16,
    borderRadius: 12,
    flex: 1
  },
})
