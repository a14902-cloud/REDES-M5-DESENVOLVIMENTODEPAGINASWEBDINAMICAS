📚 Exercícios Práticos de JavaScript
Este repositório contém dois exercícios práticos desenvolvidos para consolidar conhecimentos de JavaScript, manipulação do DOM, eventos e objetos.

🧑‍💼 Exercício Prático 1 — Cartão de Orador
🎯 Objetivo
Criar um cartão de apresentação de um orador, cujos conteúdos são atualizados através de JavaScript.
📋 Tarefas a desenvolver
1. Criar uma secção HTML com nome, cargo e tema do orador.
2. Criar um objeto JavaScript com essas três propriedades.
3. Selecionar os elementos HTML.
4. Adicionar um botão para apresentar a informação.
5. Implementar o evento click.
6. Atualizar os conteúdos com textContent.
⭐ Desafio adicional
- Acrescentar a empresa do orador.
- Alterar uma classe CSS do cartão após o clique.
🛠️ Conceitos utilizados
- Objetos JavaScript.
- document.querySelector().
- Eventos (addEventListener).
- textContent.
- Manipulação de classes CSS.

🔢 Exercício Prático 2 — Contador de Participantes
🎯 Objetivo
Utilizar variáveis, eventos e operadores para desenvolver um contador interativo.
📋 Requisitos do exercício
- Apresentar o número de participantes numa página.
- Criar um botão para adicionar um participante.
- Criar um botão para remover um participante.
- Impedir que o contador apresente valores negativos.
- Atualizar o número no HTML após cada clique.
💡 Pista de implementação
let participantes = 0;

const contador = document.querySelector("#contador");

document.querySelector("#adicionar")
  .addEventListener("click", () => {
    participantes++;
    contador.textContent = participantes;
  });
⭐ Desafio adicional
Apresentar uma mensagem quando forem atingidos 10 participantes.
🛠️ Conceitos utilizados
- Variáveis (let e const).
- Operadores (++ e --).
- Eventos (click).
- Condições (if).
- Manipulação do DOM.

💻 Tecnologias utilizadas
- HTML5
- CSS3
- JavaScript

🚀 Objetivo geral
Desenvolver competências fundamentais de programação JavaScript, aplicando conceitos teóricos em exercícios práticos e interativos.

📖 Exercícios realizados no âmbito da aprendizagem de JavaScript.
# 🚀 Web Summit – M4 | Desenvolvimento Web

## 📌 Sobre o Projeto

Este projeto foi desenvolvido no âmbito do módulo **M4 – Desenvolvimento Web**, com o objetivo de colocar em prática os conhecimentos adquiridos em JavaScript através de vários exercícios de aplicação prática.

O trabalho consiste no desenvolvimento de funcionalidades para um microsite inspirado no evento Web Summit, permitindo apresentar oradores, organizar informações e facilitar a pesquisa através de filtros interativos.

Ao longo deste projeto foram explorados diferentes métodos de JavaScript, a manipulação do DOM e a criação dinâmica de conteúdos, procurando tornar o website mais funcional e intuitivo.

---

## 🛠️ Exercícios Desenvolvidos

### 1. Arrays e Métodos

Criação de um conjunto de oradores fictícios, distribuídos por três áreas temáticas diferentes.

- Utilização de `forEach()` para apresentar os nomes dos oradores.
- Utilização de `map()` para criar um array com os nomes das empresas.
- Utilização de `filter()` para selecionar os oradores da área de Inteligência Artificial.
- Verificação dos resultados através da consola do navegador.

### 2. Cartões Dinâmicos

Desenvolvimento de uma função para criar cartões automaticamente a partir dos dados dos oradores.

- Criação de elementos HTML com `createElement()`.
- Inserção de conteúdos através de `textContent`.
- Utilização de `append()` para adicionar elementos à página.
- Aplicação de estilos através de `classList`.
- Prevenção da duplicação de cartões.

### 3. Pesquisa e Filtros

Implementação de um sistema de pesquisa que permite encontrar oradores de forma rápida e simples.

- Pesquisa por nome, independentemente de maiúsculas ou minúsculas.
- Filtragem dos oradores por área temática.
- Combinação da pesquisa com os filtros selecionados.
- Apresentação do número de resultados encontrados.
- Mensagem informativa quando não existem resultados.
- Botão para limpar os filtros.

### 4. Desafio de Autonomia

Desenvolvimento de funcionalidades adicionais para melhorar a experiência de utilização.

- Geração automática das opções do seletor através dos dados.
- Utilização de `map()` e `Set` para evitar temas repetidos.
- Manutenção da opção "Todas as áreas".
- Pesquisa também pelo nome da empresa.
- Possibilidade de ignorar acentos na pesquisa.

---

## 💻 Tecnologias Utilizadas

- **HTML5:** criação e organização da estrutura do website.
- **CSS3:** definição dos estilos, cores e apresentação visual.
- **JavaScript:** implementação da lógica e funcionalidades interativas.
- **DOM:** manipulação e atualização dinâmica dos elementos da página.
- **GitHub:** armazenamento e partilha do projeto.

---

## 🎯 Objetivos de Aprendizagem

Com a realização deste trabalho, pretende-se desenvolver e consolidar competências na linguagem JavaScript, compreender o funcionamento dos métodos de arrays e aprender a manipular elementos HTML de forma dinâmica.

Este projeto permite também melhorar a capacidade de resolução de problemas, organização do código e integração de diferentes funcionalidades numa página web.

---

## 🌐 Integração no Microsite Web Summit

Como desafio adicional, as funcionalidades desenvolvidas são integradas num microsite inspirado no Web Summit, procurando preservar a navegação e a identidade gráfica original.

O objetivo é criar uma página mais dinâmica e interativa, onde os utilizadores possam consultar os oradores, pesquisar informações e filtrar os resultados de acordo com as suas áreas de interesse.

---

## 📚 Conclusão

Este trabalho representa uma oportunidade de aplicar conhecimentos teóricos em situações práticas de desenvolvimento web.

Através dos diferentes exercícios, foi possível explorar ferramentas fundamentais de JavaScript e compreender melhor a importância da interatividade e da organização dos conteúdos no desenvolvimento de websites.

---

**Projeto académico | Módulo M4 – Desenvolvimento Web**
