import { Image } from 'react-native'

function LogoTitle() {
  return (
    <Image
      style={{ width: 30, height: 30 }}
      source={require('../../assets/icon.png')}
    />
  )
}

export default LogoTitle