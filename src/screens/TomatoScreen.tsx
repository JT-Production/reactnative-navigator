import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

const TomatoScreen = () => {
    const navigation = useNavigation()
    const {name, params} = useRoute()
  return (
    <View style={styles.container}>
      <Text style={styles.text}>GoldScreen</Text>
      <Button title="Go to Gold Screen" onPress={()=> navigation.navigate("GoldScreen", {name: "Ahmed"})} />
    </View>
  );
};

export default TomatoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "tomato",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 30,
  },
});
