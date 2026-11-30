import { StatusBar } from 'expo-status-bar'
import { Image, StyleSheet } from 'react-native'
import StartGameScreen from './screens/StartGameScreen'
import { LinearGradient } from 'expo-linear-gradient'

export default function App() {
  return (
    <LinearGradient
      colors={['#920a4e', '#ddb52f']}
      style={styles.rootScreenStyles}
    >
      <Image
        source={require('./assets/background.png')}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          opacity: 0.5
        }}
        resizeMode="cover"
      />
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
