import { useNavigation } from '@react-navigation/native'
import { Button, Text, View } from 'react-native'

const User = () => {
  const navigation = useNavigation()
  const handleOpen = () => {
    navigation.toggleDrawer()
  }

  return (
    <View>
      <Text>User</Text>
      <Button title="open navigation" onPress={handleOpen} />
    </View>
  )
}

export default User
