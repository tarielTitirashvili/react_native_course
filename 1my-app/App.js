import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.textWrapperStyles}>
        <TextInput style={styles.inputStyles} placeholder='enter goal' />
        <Button title='Add Goal' />
      </View>
      <View>
        <Text style={styles.textStyles}>Hello Tariel!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer:{
    paddingTop: 80,
    paddingHorizontal: 20
  },
  textWrapperStyles:{
    flexDirection: 'row',
    gap: 4
  },
  inputStyles:{
    borderWidth: 2,
    borderColor: 'lightblue',
    borderRadius: 12,
    padding: 8,
    width: '75%'
  },
  textStyles: {
    padding: 6,
    margin: 15, 
    borderWidth: 2, 
    borderColor: 'lightblue', 
  }
});
