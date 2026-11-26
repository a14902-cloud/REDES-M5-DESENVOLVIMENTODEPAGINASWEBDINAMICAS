
const evento = {
  nome: "Web Summit 2026",
  cidade: "Lisboa, Portugal",
  mensagem: "Bem-vindo ao futuro da tecnologia!",
  nomeautor: "André Mosqueira do Amaral",
  cargo: "CEO Liga Portugal ",
  tema: "André Mosqueira do Amaral é o CEO da Liga Portugal, liderando o desenvolvimento e a modernização do futebol profissional português."
};

const botao = document.querySelector("#atualizar");

botao.addEventListener("click", () => {
  document.querySelector("#titulo").textContent =
    evento.nome;

  document.querySelector("#local").textContent =
    evento.cidade;

  document.querySelector("#mensagem").textContent =
    evento.mensagem;

    document.querySelector("#nomeautor").textContent =
    evento.nomeautor;
    document.querySelector("#cargo").textContent =
    evento.cargo;
    document.querySelector("#tema").textContent =
    evento.tema;
});

