const styles = StyleSheet.create({
  cartao: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 3,
  },
  infoProduto: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
  preco: {
    fontSize: 16,
    color: "#555",
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  botao: {
    backgroundColor: "#007AFF",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBotao: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    lineHeight: 26,
  },
  quantidade: {
    fontSize: 20,
    marginHorizontal: 20,
    fontWeight: "bold",
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "right",
    color: "#28a745",
  },
});
