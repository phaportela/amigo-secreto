let nomes = [];

function adicionar() {
  const input = document.getElementById("nome");
  const nome = input.value.trim();

  if (nome === "") {
    alert("Digite um nome válido!");
    return;
  }

  nomes.push(nome);
  atualizarLista();
  input.value = "";
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  nomes.forEach((pessoa) => {
    const li = document.createElement("li");
    li.textContent = pessoa;
    lista.appendChild(li);
  });
}

function sortear() {
  if (nomes.length < 2) {
    alert("Adicione pelo menos 2 pessoas para sortear!");
    return;
  }

  const indice = Math.floor(Math.random() * nomes.length);
  const sorteado = nomes[indice];

  document.getElementById("resultado").textContent =
    "Seu amigo secreto é: 🎉 " + sorteado + " 🎉";
}
