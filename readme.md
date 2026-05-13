# Computação Móvel

# React Native

É um framework open-source criado pelo facebook em 2015,permitindo criar
aplicações nativas para ios e android usando javascript e react, seguindo a filosofia
"Learn once, write anywhere"

## Inovação chave

A principal inovação é permitir que desenvolvedores web utilizem suas habilidades em javascript
para criar apps móveis verdadeiramentes nativos, não híbridos.

## Evolução e adoção

Atualmente na versão 0.81.x, é mantido ativamente pela comunidade e pela Meta.
É usado por empresas como facebook,instagram,uber, airbnb e muitas outras em aplicações
com milhões de usuários

## Origem e propósito

O fabebook criout o React Native inicialmente para resolver seus próprios problemas de
desenvolvimento móvel, permitindo que uma única equipe mantivesse apps para ambas as
plataformas.

## Porque React Native na Computação Móvel?

### Demanda de mercado

O mercado mobile representa 54% do tráfego web global.Empresas precisam de soluções
rápidas e eficientes para estar presentes em ambas as plataformas móveis principais.

### Redução de custos

Permite economia de 30-50% no orçamento de desenvolvimento, eliminando a necessiadade de quipes
separadas para IOS e android.

### Reutilização de Código

Entre 70-90% do código pode ser compartilhado entre plataformas, acelerando significativamente
o time-to-market.

### Grande Comunidade

Mais de 2.3 milhões de desenvolvedores usam React Native globalmente, com um
ecossistema rico em bibliotecas e ferramentas.

# Arquitetura básica do React Native

- Javascript Thread: Executa toda a lógica da aplicação, gerencia estado e processa eventos do usuário

- Native Thread: Renderiza a interface nativa do usuário e executa operações específicas da plataforma

- Brige(ponte): Camada de comunicação assincrona entre javascript e código nativo via
  json serializado

- Shadow Thread: Calcula layouts usando yoga(sistema de layout baseado em flexbox)

# Desenvolvimento Nativo: Vantagens

- Performance Otimizada: Execução direta no hardware sem camadas intermediárias,ideal
  para apps com alta demanda computacional

- Acesso imediato a APIS: disponibilidade instantânea de novas funcionalidades
  do sistema operacional

- Debugging completo: Ferramentas nativas robustas para profilling e análise
  detalhada de performance

- UI/UX nativa: Fidelidade 100% ás diretrizes de design da plataforma(Material design/human interface)

- Tamanho reduzido: APK/IPA menor sem bibliotecas javascript e runtime adicional

# Desenvolvimento Nativo: Características

### IOS

- Linguagens: Swift/Objective-C
- Ui framework: UiKit/Swift/UI
- IDE: Xcode
- Deploy: App store

# Componentes essenciais

-View: O componente mais fundamental para construir a UI

Componente básico de ui, funciona como contêiner,suporta flexbox, estilo, toques e acessibilidade.
mapeia para a view nativa da plataforma(UIView, <div>,android.view), pode ter 0 ou vários filhos

```jsx
import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

const ViewBoxesWithColorAndText = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flexDirection: "row" }}>
        <View style={{ height: 100, backgroundColor: "blue", flex: 0.2 }} />
        <View style={{ height: 100, backgroundColor: "red", flex: 0.4 }} />
        <Text>Hello World!</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default ViewBoxesWithColorAndText;
```

- Text: A component for display test

o Text suporta aninhamento,estilização e manipulação de toque,comportamento diferente de layout,
usa layout de texto, não flexbox, elementos internos não são retângulos, mas se ajustam ao final da linha

```jsx
mport React, {useState} from 'react';
import {Text, StyleSheet} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const TextInANest = () => {
  const [titleText, setTitleText] = useState("Bird's Nest");
  const bodyText = 'This is not really a bird nest.';

  const onPressTitle = () => {
    setTitleText("Bird's Nest [pressed]");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.baseText}>
          <Text style={styles.titleText} onPress={onPressTitle}>
            {titleText}
            {'\n'}
            {'\n'}
          </Text>
          <Text numberOfLines={5}>{bodyText}</Text>
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  baseText: {
    fontFamily: 'Cochin',
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default TextInANest;

```

- StyleSheet: fornece uma camada de abstração similar ao css

separa estilos da função de render para melhorar a legibilidade,
nomeie os estilos para dar significados e incentivar reutilização
, use stylesheet.create() para validação estática e sugestões de estilo
no IDE

- Button: um componente básico de butão que pode render bem em qualquer plataforma,
  suporta um nível mínimo de customização

Props:

- OnPress: Handler chamada sempre que acontece interação com o botão
- Tittle: Texto renderizado dentro do botão
- acessbilityLabel: Texto utilizado pelos recursos de leitores de tela
- disabled: Booleano para desabilitar o botão
- color: ios: cor do texto do botão, android: cor de background do botão

```jsx
import React from "react";
import { StyleSheet, Button, View, Text, Alert, Platform } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

const Separator = () => <View style={styles.separator} />;

function showAlert(message) {
  if (Platform.OS === "web") {
    window.alert(message);
  } else {
    Alert.alert(message);
  }
}

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.title}>
          The title and onPress handler are required. It is recommended to set
          accessibilityLabel to help make your app usable by everyone.
        </Text>
        <Button
          title="Press me"
          onPress={() => showAlert("Simple Button pressed")}
        />
      </View>
      <Separator />
      <View>
        <Text style={styles.title}>
          Adjust the color in a way that looks standard on each platform. On
          iOS, the color prop controls the color of the text. On Android, the
          color adjusts the background color of the button.
        </Text>
        <Button
          title="Press me"
          color="#f194ff"
          onPress={() => showAlert("Button with adjusted color pressed")}
        />
      </View>
      <Separator />
      <View>
        <Text style={styles.title}>
          All interaction for the component are disabled.
        </Text>
        <Button
          title="Press me"
          disabled
          onPress={() => showAlert("Cannot press this one")}
        />
      </View>
      <Separator />
      <View>
        <Text style={styles.title}>
          This layout strategy lets the title define the width of the button.
        </Text>
        <View style={styles.fixToText}>
          <Button
            title="Left button"
            onPress={() => showAlert("Left button pressed")}
          />
          <Button
            title="Right button"
            onPress={() => showAlert("Right button pressed")}
          />
        </View>
      </View>
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    marginHorizontal: 16,
  },
  title: {
    textAlign: "center",
    marginVertical: 8,
  },
  fixToText: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  separator: {
    marginVertical: 8,
    borderBottomColor: "#737373",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});

export default App;
```

### O que é Flexbox

É um modelo de layout criado para a web que foi projetado com o intuito de fornecer um layout
consistente em diferentes tamanhos de tela

- flexdirection: row,row-reverse, column e column-reverse
- alignitems: stretch,center,start e end
- justifycontent: start,center, space-between, space-around e space-evenly

## Componentes

São partes reutilizáveis de interface do usuário(UI), recebendo entradas(props) e retorna elementos
react

- São definidos como funções javascript
- Normalmente se aproveitam da sinxtax de arrow function

os componentes são utilizados como blocos de construção para projetos maiores,contendo
logicas de renderização, entradas e saídas, permitindo um melhor controle do projeto

- nomeados convencionalmente em PascalCase
- Carregam um paradigma de quando é necessário separar uma parte da UI em um componente novo ou reutilizar um existente

## Ciclo de vida dos componentes

Em function components existem três principais fases

### Montagem(Mounting)

- Quando o componente aparece pela primeira vez na tela

### Atualização(Updating)

- Quando o componente é re-renderizado por causa de mudanças de estado ou props

### Desmontagem(Unmount)

- Quando o componente é removido da tela(por exemplo, ao mudar de página
  )

## Props

- Equivalente a argumentos de uma função
- Utiliza-se do conceito de object destructuring e spread operator
- Suportam valores padrões

props permitem que um componente seja customizável sem alterações no código, sendo uma ferramenta versátil para reusabilidade dos componentes

- Props podem ser de qualquer tipo(números,strings,objetos,funções,outros componentes)
- Todo componente

Props padrões: Todos os componentes por padrão possuem as seguintes props

- Children: recebe os componentes filhos do atual permitindo um melhor controle quando trabalhando com listas

- Key: Controla a identificação única dos componentes, sendo util para evitar duplicatas(e permitir seleções)

- ref: Permite acesso direto de da referência do componente(funcionando como um ponteiro)

## UseEffect

- Hook do react que permite executar efeitos colaterais em componentes funcionais

## Fetch Api

- Interface moderna do javascript que permite fazer requisições http
