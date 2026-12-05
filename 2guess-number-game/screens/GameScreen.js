import { StyleSheet, Text, View } from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import { GAME_SCREENS } from '../screens'
import PrimaryTitle from '../components/texts/titles/PrimaryTitle'
import { COLORS } from '../constant/colors'

const GameScreen = (props) => {
  const { userNumber, handleChangeScreen } = props
  const handlePressBack = () => {
    handleChangeScreen(GAME_SCREENS.StartGameScreen)
  }
  return (
    <View style={styles.gameContainer}>
      <View style={styles.titleContainer}>
        <PrimaryTitle>Opponent's Guess</PrimaryTitle>
      </View>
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
  titleContainer: {
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent500,
    padding: 8
  }
})
