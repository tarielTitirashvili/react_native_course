// import { StatusBar } from 'expo-status-bar'
// import { StyleSheet, View } from 'react-native'
import CategoriesScreen from './screens/categoriesScreen'
// import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MealsOverviewScreen from './screens/mealsOverviewScreen'
import LogoTitle from './components/logo/logo'
import HeaderTitle from './components/headerTitle'
// import { MEALS } from './data/dummyDate'

export default function App() {
  const Stack = createNativeStackNavigator()
  return (
    // <View style={styles.container}>
    //   <SafeAreaProvider>
    //     <SafeAreaView style={{ flex: 1 }}>
    //       <StatusBar style="light" />
    //       <View style={{ height: '100%' }}>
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
            headerTitle: (props) => <LogoTitle {...props} />,
          }}
          name="MealsCategories"
          component={CategoriesScreen}
        />
        <Stack.Screen
          name="MealsOverview"
          options={({ route, navigation }) => {
            return {
              headerTitle: () => {
                return <HeaderTitle categoryId={route.params.categoryId} />
              },
            }
          }}
          component={MealsOverviewScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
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
