import React, { ReactNode } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";


interface BoxProps {
  children: ReactNode;
}

type NavigationProps = NativeStackScreenProps<RootStackParamList>


const Settings: React.FC<NavigationProps> = ({navigation}) => {
    return (
        <View >
            <Text >Settings</Text>
            <Button
                title="Home"
                onPress={() => navigation.navigate("Home")}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    settings: {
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

export default Settings;