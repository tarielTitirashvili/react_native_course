import {
  // Dimensions,
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  ScrollView,
  Platform,
} from 'react-native'
import PrimaryButton from '../components/buttons/PrimaryButton'
import PrimaryTitle from '../components/texts/titles/PrimaryTitle'
import { COLORS } from '../constant/colors'

// const deviceParams = Dimensions.get('window')

const GameOverScreen = (props) => {
  const { countMovesRef, userNumber, restartGame, guessRounds } = props

  const { width } = useWindowDimensions()
  let imageSize = 300
  let titlePaddingVertical = 24
  let titleMarginTop = 0

  if (width < 400) {
    imageSize = 150
  }
  if (width > 550) {
    imageSize = 80
    titlePaddingVertical = 8
    titleMarginTop = 12
  }

  let imageStyles = {
    width: imageSize,
    height: imageSize,
  }

  return (
    <ScrollView contentContainerStyle={styles.screenContainer}>
      <View
        style={[
          styles.titleContainer,
          { paddingVertical: titlePaddingVertical, marginTop: titleMarginTop },
        ]}
      >
        <PrimaryTitle style={styles.titleStyles}>GAME OVER!</PrimaryTitle>
      </View>
      <View style={styles.imageContainer}>
        <Image
          style={[styles.imageStyles, imageStyles]}
          source={require('../assets/success.png')}
        />
      </View>
      <PrimaryTitle style={styles.summaryTextStyles}>
        your phone needed
        <Text style={styles.numberTextStyles}>{countMovesRef.current}</Text>
        rounds to guess the number
        <Text style={styles.numberTextStyles}>{userNumber}</Text>, and best
        Result off phone was
        <Text style={styles.numberTextStyles}>{Math.min(...guessRounds)}</Text>
      </PrimaryTitle>
      <PrimaryButton handlePress={restartGame}>START NEW GAME!</PrimaryButton>
    </ScrollView>
  )
}

export default GameOverScreen

const styles = StyleSheet.create({
  screenContainer: {
    alignItems: 'center',
    // justifyContent: 'center',
    flex: 1,
  },
  titleStyles: {
    color: COLORS.neutral100,
    fontWeight: 900,
  },
  titleContainer: {
    borderWidth: Platform.OS === 'ios' ? 4 : 0,
    borderColor: COLORS.neutral100,
    borderRadius: 12,
    paddingHorizontal: 24,
    width: '80%',
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 24,
  },
  imageContainer: {
    // width: deviceParams.width > 400 ? 300 : 150,
    // height: deviceParams.width > 400 ? 300 : 150,
    borderRadius: 150,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 8,
    borderColor: COLORS.accent500,
  },
  imageStyles: {
    width: '100%',
    height: '100%',
  },
  summaryTextStyles: {
    color: COLORS.neutral100,
    textAlign: 'center',
    fontSize: 24,
    marginBottom: 12,
  },
  numberTextStyles: {
    fontFamily: 'open-sans',
    color: COLORS.primary550,
    fontWeight: 900,
    fontSize: 30,
  },
})
