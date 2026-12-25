const campoValor = document.getElementById("valor");
const campoPorcentagem = document.getElementById("porcentagem");
const botaoCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");
botaoCalcular.addEventListener("click", function () {
    const valor = Number(campoValor.value);
    const porcentagem = Number(campoPorcentagem.value);
    const gorjeta = valor * (porcentagem / 100);
    const total = valor + gorjeta;
    resultado.textContent = `Gorjeta: ${gorjeta.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}, Total: ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
});