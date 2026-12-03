import { Text, View } from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import { GAME_SCREENS } from '../constants'

const GameOverScreen = (props) => {
  const { handleChangeScreen } = props
  const handlePressBack = () =>{
    handleChangeScreen(GAME_SCREENS.StartGameScreen)
  }
  return (
    <View>
      <Text>GameOverScreen!!!</Text>
      <Text>GameOverScreen!!!</Text>
      <Text>GameOverScreen!!!</Text>
      <PrimaryButton handlePress={handlePressBack} >
        back
      </PrimaryButton>
    </View>
  )
}

export default GameOverScreen
