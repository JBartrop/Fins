import React, { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";


interface BoxProps {
  children: ReactNode;
}


const Box: React.FC<BoxProps> = ({ children }) => {
    return (
        <View style={styles.box}>
            <Text style={styles.boxText}>{children}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
    height: 100,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "lightgray",
    margin: 10,
    // borderCurve: "circular",
    borderRadius: 15,
  },
  boxText:{
    color: "darkslategray",
    fontWeight: "bold",
  },
})

export default Box;