// # Feito por
// Lucas Brulezzi dos Santos
// Marina Santos Bessa Macedo
// Maria Eduarda Queiroz de Almeida

import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CartaoTarefa({ titulo, categoria, prazo, concluida }) {

  // Constante do estado da tarefa
  const statusTexto = concluida ? "Concluida" : "Pendente";
  // Constante para a cor do estado da tarefa caso esteja concluida ou pendente
  const statusCor = concluida ? "#0a7a2a" : "#c40000";
  const statusBg = concluida ? "rgba(10, 122, 42, 0.12)" : "rgba(196, 0, 0, 0.12)";

  // Constante para o Alert ser enviado ao pressionar "ver detalhes"
  const handleVerDetalhes = () => {
    Alert.alert(titulo, `Prazo: ${prazo}`);
  };

  return (

    // Container e o bloco inteiro
    <View style={styles.container}>

    // Titulo (auto-explicativo)
      <Text style={styles.titulo}>{titulo}</Text>

      // Bloco onde as categorias são mostradas, sendo o Stylesheet de .bloco utilizado para ambos Categoria, Prazo e estado da tarefa
      <View style={styles.bloco}>
        <Text style={styles.rotulo}>Categoria</Text>
        <Text style={styles.valor}>{categoria}</Text>
      </View>
      // Bloco onde o prazo da tarefa esta localizado, Utiliza stylesheet de .bloco
      <View style={styles.bloco}>
        <Text style={styles.rotulo}>Prazo</Text>
        <Text style={styles.valor}>{prazo}</Text>
      </View>

      // Bloco onde esta localizado o estado atual da tarefa
      <View style={styles.bloco}>
        <Text style={styles.rotulo}>Estado da tarefa</Text>
        <View style={[styles.conclusao, { backgroundColor: statusBg }]}>
          <Text style={[styles.conclusaoTexto, { color: statusCor }]}>{statusTexto}</Text>
        </View>
      </View>
      
      // Botão de "Ver Detalhes" q envia um Alert ao ser clicado
      <TouchableOpacity
        style={styles.botao}
        activeOpacity={0.8}
        onPress={handleVerDetalhes}
      >
        <Text style={styles.botaoTexto}>Ver Detalhes</Text>
      </TouchableOpacity>
    </View>
  );
}

// Stylesheet muito texto pra explicar mas eu criei tudo em html e css e transportei pra React-Native
const styles = StyleSheet.create({
  container: {
    width: "80%",
    marginLeft: "10%",
    marginTop: "20%",
    borderRadius: 20,
    borderWidth: 4,
    borderColor: "#000",
    backgroundColor: "rgba(0, 0, 0, 0.13)",
    paddingBottom: 24,
  },
  titulo: {
    textAlign: "center",
    fontFamily: "Arial",
    marginTop: "5%",
    fontSize: 30,
    fontWeight: "700",
    color: "#000",
  },
  bloco: {
    alignItems: "center",
    marginTop: "15%",
  },
  rotulo: {
    fontFamily: "Arial",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  valor: {
    marginTop: 8,
    fontSize: 25,
    fontWeight: "300",
    textAlign: "center",
    fontFamily: "Arial",
  },
  conclusao: {
    marginTop: 8,
    width: "70%",
    paddingVertical: 10,
    borderRadius: 9999,
    alignItems: "center",
  },
  conclusaoTexto: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Arial",
  },
  botao: {
    marginTop: 24,
    alignSelf: "center",
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 9999,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Arial",
  },
});
