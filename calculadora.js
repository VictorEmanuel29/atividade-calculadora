const campoPreco = document.getElementById("preco-calc");
const campoDesconto = document.getElementById("desconto-calc");
const botaoCalcular = document.getElementById("calcular");
const saida = document.getElementById("saida-calc");

function mostrarMensagem(texto, ehErro) {
  saida.textContent = texto;
  saida.style.color = ehErro ? "#ffb4ac" : "";
}

function calcular() {
  // TODO 1: campos vazios ou só com espaços
  const textoPreco = campoPreco.value.trim();
  const textoDesconto = campoDesconto.value.trim();

  if (textoPreco === "" || textoDesconto === "") {
    mostrarMensagem("Preencha o preço e o desconto antes de calcular.", true);
    return;
  }

  // TODO 2: conversão para número
  const preco = Number(textoPreco);
  const desconto = Number(textoDesconto);

  if (!Number.isFinite(preco) || !Number.isFinite(desconto)) {
    mostrarMensagem("Erro: informe apenas valores numéricos válidos.", true);
    return;
  }

  // TODO 3: limites
  const problemas = [];
  if (preco < 0) {
    problemas.push("o preço deve ser maior ou igual a zero");
  }
  if (desconto < 0 || desconto > 100) {
    problemas.push("o desconto deve estar entre 0% e 100%");
  }

  if (problemas.length > 0) {
    mostrarMensagem("Corrija: " + problemas.join("; ") + ".", true);
    return;
  }

  // TODO 4: cálculo e exibição
  const precoFinal = calcularPrecoFinal(preco, desconto);
  mostrarMensagem("Preço final: " + formatarMoeda(precoFinal), false);
}

botaoCalcular.addEventListener("click", calcular);