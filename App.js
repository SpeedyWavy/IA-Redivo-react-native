import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import CartaoTarefa from "./components/CartaoTarefa";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <CartaoTarefa
        titulo="Estudar React Native"
        categoria="Estudo"
        prazo="10/04/2026"
        concluida={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
  },
});
