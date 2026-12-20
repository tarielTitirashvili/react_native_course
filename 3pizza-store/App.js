// import { StatusBar } from 'expo-status-bar'
// import { StyleSheet, View } from 'react-native'
import CategoriesScreen from './screens/categoriesScreen'
// import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MealsOverviewScreen from './screens/mealsOverviewScreen'
import LogoTitle from './components/logo/logo'
import MealDetails from './screens/mealDetails'
// import { MEALS } from './data/dummyDate'
import { createDrawerNavigator } from '@react-navigation/drawer'
import FavoritesScreen from './screens/favoritesScreen'
import { FontAwesome5 } from '@expo/vector-icons'
import FavoritesContextProvider from './store/context/favorites-context'
import { Provider } from 'react-redux'
import { store } from './store/redux/store'

const Stack = createNativeStackNavigator()
const Drawer = createDrawerNavigator()

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        title: 'Categories',
        headerStyle: {
          backgroundColor: '#58c2dd',
        },
        // Header title color
        headerTintColor: '#660909af',
        drawerActiveBackgroundColor: '#bfdce3',
        drawerActiveTintColor: '#8a0000af',
        drawerItemStyle: {
          borderRadius: 12,
        },
        drawerStyle: {
          backgroundColor: '#58c2dd',
        },
        contentStyle: {
          backgroundColor: '#bfdce3',
        },
      }}
    >
      <Drawer.Screen
        options={{
          drawerIcon: ({ color }) => {
            // active color when selected
            return <FontAwesome5 name="home" size={24} color={color} />
          },
        }}
        name="categories"
        component={CategoriesScreen}
      />
      <Drawer.Screen
        options={{
          drawerIcon: ({ color }) => {
            // active color when selected
            return <FontAwesome5 name="star" size={24} color={color} />
          },
        }}
        name="favorites"
        component={FavoritesScreen}
      />
    </Drawer.Navigator>
  )
}

export default function App() {
  return (
    // <View style={styles.container}>
    //   <SafeAreaProvider>
    //     <SafeAreaView style={{ flex: 1 }}>
    //       <StatusBar style="light" />
    //       <View style={{ height: '100%' }}>
    <Provider store={store}>
      <FavoritesContextProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              title: 'Categories',
              headerStyle: {
                backgroundColor: '#58c2dd',
              },
              // Header title color
              headerTintColor: '#660909af',
              contentStyle: {
                backgroundColor: '#bfdce3',
              },
            }}
            initialRouteName="MealsCategories"
          >
            <Stack.Screen
              options={{
                headerShown: false,
                // headerTitle: (props) => <LogoTitle {...props} />,
              }}
              name="MealsCategories"
              component={DrawerNavigator}
            />
            <Stack.Screen
              name="MealsOverview"
              component={MealsOverviewScreen}
            />
            <Stack.Screen
              name="MealDetails"
              options={{
                animation: 'flip',
                presentation: 'modal',
              }}
              component={MealDetails}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesContextProvider>
    </Provider>
    //       </View>
    //     </SafeAreaView>
    //   </SafeAreaProvider>
    // </View>
  )
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     // backgroundColor: '#b84610',
//     alignItems: 'center',
//     // justifyContent: 'center',
//   },
// })
