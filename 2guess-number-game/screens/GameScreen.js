import { Alert, StyleSheet, useWindowDimensions, View } from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import { GAME_SCREENS } from '../screens'
import PrimaryTitle from '../components/texts/titles/PrimaryTitle'
import { COLORS } from '../constant/colors'
import { useRef, useState } from 'react'
import NumberContainer from '../components/game/NumberContainer'
import InfoCard from '../components/cards/infoCard'
import Ionicons from '@expo/vector-icons/Ionicons'

function generateRandomBetween(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min

  if (rndNum === exclude) {
    return generateRandomBetween(min, max, exclude)
  } else {
    return rndNum
  }
}

const GameScreen = (props) => {
  const { userNumber, handleChangeScreen, countMovesRef, setGuessRounds } =
    props
  const { width } = useWindowDimensions()

  const boundariesRef = useRef({
    min: 1,
    max: 100,
  })
  const deviseWonRef = useRef(false)

  const initialGuess = generateRandomBetween(
    boundariesRef.current.min,
    boundariesRef.current.max,
    userNumber,
  )
  const [currentGuess, setCurrentGuess] = useState(initialGuess)

  const updateGuess = () => {
    const newGuess = generateRandomBetween(
      boundariesRef.current.min,
      boundariesRef.current.max,
      currentGuess,
    )
    countMovesRef.current = countMovesRef.current + 1
    if (newGuess === userNumber) {
      setGuessRounds((prev) => [countMovesRef.current, ...prev])
      handleChangeScreen(GAME_SCREENS.GameOverScreen)
    }
    setCurrentGuess(newGuess)
  }

  const handleNextGuess = (direction) => {
    if (
      (direction === 'lower' && currentGuess < userNumber) ||
      (direction === 'greater' && currentGuess > userNumber)
    ) {
      return Alert.alert('Do not lie', 'you should provide valid direction!', [
        {
          text: 'Okay',
          // onPress: () => handleResetInput(''),
          style: 'destructive',
        },
      ])
    }
    if (deviseWonRef.current) return

    if (direction === 'greater') {
      boundariesRef.current.min = currentGuess + 1
      updateGuess()
    }
    if (direction === 'lower') {
      boundariesRef.current.max = currentGuess
      updateGuess()
    }
  }
  let gameContent = (
    <>
      <NumberContainer>{currentGuess}</NumberContainer>
      <InfoCard style={styles.cardStyles}>
        <PrimaryTitle> Lower or higher?</PrimaryTitle>
        <View style={styles.buttonsContainer}>
          <View style={styles.buttonContainer}>
            <PrimaryButton handlePress={handleNextGuess.bind(this, 'lower')}>
              <Ionicons name="remove" size={24} color={COLORS.accent500} />
            </PrimaryButton>
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton handlePress={handleNextGuess.bind(this, 'greater')}>
              <Ionicons name="add" size={24} color={COLORS.accent500} />
            </PrimaryButton>
          </View>
        </View>
      </InfoCard>
    </>
  )

  if (width > 550) {
    gameContent = (
      <View style={styles.landscapeDimensionStyles}>
        <View style={styles.buttonContainer}>
          <PrimaryButton handlePress={handleNextGuess.bind(this, 'lower')}>
            <Ionicons name="remove" size={24} color={COLORS.accent500} />
          </PrimaryButton>
        </View>
        <NumberContainer>{currentGuess}</NumberContainer>
        <View style={styles.buttonContainer}>
          <PrimaryButton handlePress={handleNextGuess.bind(this, 'greater')}>
            <Ionicons name="add" size={24} color={COLORS.accent500} />
          </PrimaryButton>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.gameContainer}>
      <View style={styles.titleContainer}>
        <PrimaryTitle style={styles.titleStyles}>Opponent's Guess</PrimaryTitle>
      </View>
      {gameContent}
    </View>
  )
}

export default GameScreen

const styles = StyleSheet.create({
  gameContainer: {
    marginHorizontal: 12,
    padding: 16,
    borderRadius: 12,
    flex: 1,
    alignItems: 'center',
  },
  landscapeDimensionStyles: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginHorizontal: 36
  },
  titleContainer: {
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.neutral100,
    paddingVertical: 8,
    paddingHorizontal: 32,
    borderRadius: 8,
    maxWidth: '80%',
  },
  titleStyles: {
    color: COLORS.neutral100,
  },
  cardStyles: {
    alignItems: 'center',
    gap: 6,
    marginVertical: 24,
  },
  buttonsContainer: {
    marginTop: 24,
    flexDirection: 'row',
    gap: 12,
  },
  buttonContainer: {
    width: '50%',
  },
})
