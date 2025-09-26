import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Box from './components/box';


export default function App() {
  return (
    <View style={styles.container}>
      <Box>b1</Box>
      <Box>b1</Box>
      <Box>b1</Box>
      <Box>b1</Box>
      <Box>b1</Box>
      <Box>b1</Box>
      <Box>b1</Box><Box>b1</Box>
      <Box>b1</Box>
      <Box>b1</Box>
      <StatusBar style="auto" />
    </View>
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
      ios: { paddingTop: 40 },
      android: { paddingTop: 40 },
    }),
  },
});
