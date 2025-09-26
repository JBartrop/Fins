// import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, StatusBar, Text, View, Button } from 'react-native';
import Box from './components/box';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from './pages/home';
import Settings from './pages/settings';
import Details from './pages/details';

 export type RootStackParamList = {
    Home: undefined;
    Settings: undefined;
    Details: { title: string, content?: string, stock?: number };
 };

const stack = createNativeStackNavigator<RootStackParamList>()


export default function App() {
  return (
    <NavigationContainer>
      <stack.Navigator>
        <stack.Screen name='Home' component={Home} />
        <stack.Screen name='Settings' component={Settings} />
        <stack.Screen 
        name='Details' 
        component={Details}
        options={({route}) => ({
          headerRight: () => {
            return(
              <Button
              title="Buy"
              onPress={() => {}}
              disabled={route.params.stock === 0} />
            )
          }
        })}
         />
      </stack.Navigator>
    </NavigationContainer>
    // <View style={styles.container}>
    //   <Box>b1</Box>
    //   <Box>b1</Box>
    //   <Box>b1</Box>
    //   <Box>b1</Box>
    //   <Box>b1</Box>
    //   <Box>b1</Box>
    //   <Box>b1</Box><Box>b1</Box>
    //   <Box>b1</Box>
    //   <Box>b1</Box>
    //   <StatusBar  barStyle="dark-content" />
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    // alignItems: 'center',
    justifyContent: "space-between",
    flexDirection: "row",
    flexWrap: "wrap",
    ...Platform.select({
      ios: { paddingTop: 30 },
      android: { paddingTop: StatusBar.currentHeight },
    }),
  },
});
