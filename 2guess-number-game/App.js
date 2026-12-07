import { StatusBar } from 'expo-status-bar'
import { useFonts } from 'expo-font'
import { Image, StyleSheet } from 'react-native'
import { useEffect, useRef, useState } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import * as SplashScreen from 'expo-splash-screen'

import StartGameScreen from './screens/StartGameScreen'
import { LinearGradient } from 'expo-linear-gradient'
import { GAME_SCREENS } from './screens'
import GameScreen from './screens/GameScreen'
import GameOverScreen from './screens/GameOverScreen'
import { COLORS } from './constant/colors'

SplashScreen.preventAutoHideAsync()

export default function App() {
  const [userNumber, setUserNumber] = useState(null)
  const [screen, setScreen] = useState(GAME_SCREENS.StartGameScreen)
  const [guessRounds, setGuessRounds] = useState([])
  const countMovesRef = useRef(0)

  const restartGame = () => {
    countMovesRef.current = 0
    setUserNumber(null)
    setScreen(GAME_SCREENS.StartGameScreen)
  }

  const [fontsLoaded] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf'),
  })

  let activeScreen = (
    <StartGameScreen
      handleChangeScreen={handleChangeScreen}
      handleSaveUserSelectedNumber={handleSaveUserSelectedNumber}
    />
  )

  const handleChangeScreen = (screen) => {
    setScreen(screen)
  }
  const handleSaveUserSelectedNumber = (selectedNumber) => {
    setUserNumber(selectedNumber)
  }
  switch (screen) {
    case GAME_SCREENS.StartGameScreen:
      activeScreen = (
        <StartGameScreen
          handleChangeScreen={handleChangeScreen}
          handleSaveUserSelectedNumber={handleSaveUserSelectedNumber}
        />
      )
      break
    case GAME_SCREENS.GameScreen:
      activeScreen = (
        <GameScreen
          userNumber={userNumber}
          handleChangeScreen={handleChangeScreen}
          countMovesRef={countMovesRef}
          setGuessRounds={setGuessRounds}
        />
      )
      break
    case GAME_SCREENS.GameOverScreen:
      activeScreen = (
        <GameOverScreen
          userNumber={userNumber}
          countMovesRef={countMovesRef}
          guessRounds={guessRounds}
          restartGame={restartGame}
        />
      )
      break
  }

  useEffect(() => {
    if (userNumber === undefined) {
      setScreen(GAME_SCREENS.StartGameScreen)
    }
  }, [])

  if (!fontsLoaded) {
    return null
  }

  return (
    <>
      <StatusBar style='light' />
      <LinearGradient
        colors={[COLORS.primary550, COLORS.accent500]}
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
            opacity: 0.5,
          }}
          resizeMode="cover"
        />
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>{activeScreen}</SafeAreaView>
        </SafeAreaProvider>
      </LinearGradient>
    </>
  )
}

const styles = StyleSheet.create({
  rootScreenStyles: {
    // backgroundColor: '#ddb52f',
    flexGrow: 1,
  },
})
SplashScreen.hideAsync()
