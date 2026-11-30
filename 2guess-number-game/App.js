import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import StartGameScreen from './screens/StartGameScreen'
import { LinearGradient } from 'expo-linear-gradient'

export default function App() {
  return (
    <LinearGradient
      colors={['#920a4e', '#ddb52f']}
      style={styles.rootScreenStyles}
    >
      <StartGameScreen />
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  rootScreenStyles: {
    // backgroundColor: '#ddb52f',
    flexGrow: 1,
  },
})
