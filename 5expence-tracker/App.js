import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AllExpenses from './screens/AllExpenses'
import ManageExpense from './screens/ManageExpense'
import RecentExpenses from './screens/RecentExpenses'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { COLORS } from './constants/colors'
import IconButton from './components/buttons/iconButton'
import { Provider } from 'react-redux'
import { store } from './redux/store'

const Stack = createNativeStackNavigator()
const BottomTabs = createBottomTabNavigator()

function ExpensesOverview() {
  const { navigate } = useNavigation()
  const handlePressPlus = () => {
    navigate('ManageExpense')
  }

  return (
    <BottomTabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.pink,
        tabBarActiveBackgroundColor: COLORS.grayLight,
        headerRight: () => {
          return <IconButton name="plus" handlePress={handlePressPlus} />
        },
      }}
      initialRouteName="RecentExpenses"
    >
      <BottomTabs.Screen
        name="RecentExpenses"
        component={RecentExpenses}
        options={{
          title: 'Recent',
          tabBarIcon: ({ size, focused }) => (
            <MaterialCommunityIcons
              name="timer-sand-complete"
              size={size}
              color={focused ? COLORS.pink : COLORS.gray}
            />
          ),
        }}
      />
      <BottomTabs.Screen
        name="AllExpenses"
        component={AllExpenses}
        options={{
          title: 'ALL Expenses',
          tabBarIcon: ({ size, focused }) => (
            <MaterialCommunityIcons
              name="wallet"
              size={size}
              color={focused ? COLORS.pink : COLORS.gray}
            />
          ),
        }}
      />
    </BottomTabs.Navigator>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="ExpensesOverview"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="ExpensesOverview" component={ExpensesOverview} />
          <Stack.Screen
            name="ManageExpense"
            options={{
              animation: 'flip',
              presentation: 'modal',
              headerShown: true,
              title: 'Add Expense',
            }}
            component={ManageExpense}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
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
