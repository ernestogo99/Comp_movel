import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ItemCarrinho({ nome, preco }) {
  const [quantidade, setQuantidade] = useState(0);

  const adicionar = () => setQuantidade(quantidade + 1);

  const remover = () => {
    if (quantidade > 0) {
      setQuantidade(quantidade - 1);
    }
  };

  const total = (preco * quantidade).toFixed(2);

  return (
    <View style={styles.cartao}>
      <View style={styles.infoProduto}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.preco}>R$ {preco.toFixed(2)}</Text>
      </View>

      <View style={styles.controles}>
        <TouchableOpacity style={styles.botao} onPress={remover}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <Text style={styles.quantidade}>{quantidade}</Text>

        <TouchableOpacity style={styles.botao} onPress={adicionar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.total}>Total: R$ {total}</Text>
    </View>
  );
}
