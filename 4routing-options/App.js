import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
// import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import Welcome from './screens/welcome'
import User from './screens/user'
import AntDesign from '@expo/vector-icons/AntDesign'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5'
import Home from './screens/home'
import Profile from './screens/prifile'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

// const Drawer = createDrawerNavigator()
const Tab = createBottomTabNavigator()

export default function App() {
  return (
    <NavigationContainer>
      {/* DRAWER navigator */}
      {/* <Drawer.Navigator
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
      </Drawer.Navigator> */}
      <Tab.Navigator screenOptions={{
        tabBarActiveTintColor: '#c2a47d',
        tabBarActiveBackgroundColor: '#efdcb89c'
      }}>
        <Tab.Screen
          options={{
            tabBarIcon: ({ color }) => {
              // active color when selected
              return <FontAwesome5 name="home" size={24} color={color} />
            },
          }}
          name="Home"
          component={Home}
        />
        <Tab.Screen
          options={{
            tabBarIcon: ({ color }) => {
              // active color when selected
              return <AntDesign name="aliwangwang" size={24} color={color} />
            },
          }}
          name="Profile"
          component={Profile}
        />
      </Tab.Navigator>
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
