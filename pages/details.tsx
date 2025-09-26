import React, { ReactNode, useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";


interface BoxProps {
  children: ReactNode;
}

type NavigationProps = NativeStackScreenProps<RootStackParamList, "Details">


const Details: React.FC<NavigationProps> = ({route, navigation}) => {

     const { title, content } = route.params;

      useEffect(() => {
        navigation.setOptions({ title });
      }, []);
    return (
        <View >
            <Text>{content}</Text>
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

export default Details;