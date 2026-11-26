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
