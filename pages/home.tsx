import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { ReactNode } from "react";
import { Button, StatusBar, StyleSheet, Text, View } from "react-native";
import { RootStackParamList } from "../App";
// import { StatusBar } from "expo-status-bar";


interface BoxProps {
  children: ReactNode;
}

type NavigationProps = NativeStackScreenProps<RootStackParamList,  "Home">



const Home: React.FC<NavigationProps> = ({ navigation }) => {
    return (
        <View >
            <Text >HOME</Text>
            <Button
                title="First Item"
                onPress={() => navigation.navigate("Details", { title: "First Item" , content: "First Item Content",stock: 1,})}
            />
            <Button
                title="Second Item"
                onPress={() => navigation.navigate("Details", { title: "Second Item" , content: "Second Item Content",stock: 0, })} 
            />
            <Button
            title="Settings"
            onPress={() => navigation.navigate("Settings")}
            />
            <StatusBar barStyle={"dark-content"} />
        </View>
    )
}

const styles = StyleSheet.create({
    home: {
    height: 100,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "lightgray",
    margin: 10,
    // borderCurve: "circular",
    borderRadius: 15,
  },
})

export default Home;