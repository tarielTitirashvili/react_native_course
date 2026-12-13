import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
// import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import Welcome from './screens/welcome'
import User from './screens/user'
import AntDesign from '@expo/vector-icons/AntDesign'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5'

const Drawer = createDrawerNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: 'red',
          },
          headerTintColor: '#fff',
          drawerActiveBackgroundColor: '#ffcccccf',
          drawerActiveTintColor: 'red',
          drawerItemStyle: {
            borderRadius: 12,
          },
        }}
        initialRouteName="welcome"
      >
        <Drawer.Screen
          options={{
            drawerLabel: 'welcome tariel',
            drawerIcon: ({ color }) => {
              // active color when selected

              return <FontAwesome5 name="home" size={24} color={color} />
            },
          }}
          name="welcome"
          component={Welcome}
        />
        <Drawer.Screen
          name="user"
          component={User}
          options={{
            drawerIcon: ({ color }) => {
              // active color when selected
              return <AntDesign name="aliwangwang" size={24} color={color} />
            },
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
