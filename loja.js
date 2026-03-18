// ===============================
// Sistema de Loja de Papelaria
// ===============================

// Constantes
const PRECO_PRODUTO = 5.00; // preço unitário
const LIMITE_ITENS = 100; // máximo por pedido
const TAXA_ENTREGA = 10.00; // frete fixo

// Entrada de dados
const prompt = require("prompt-sync")();

let nomeCliente = prompt("Digite o nome do cliente: ");
let quantidade = Number(prompt("Digite a quantidade de itens: "));

// Validação do limite
if (quantidade > LIMITE_ITENS) {
    console.log("\n Erro: Quantidade excede o limite permitido!");
    console.log(`Máximo permitido: ${LIMITE_ITENS} itens.`);
} else if (quantidade <= 0) {
    console.log("\n Erro: Quantidade inválida!");
} else {

    // Cálculo do valor da compra
    let valorProdutos = quantidade * PRECO_PRODUTO;

    // Regra de desconto (exemplo: 10% acima de 20 itens)
    let desconto = 0;
    if (quantidade >= 20) {
        desconto = valorProdutos * 0.10;
    }

    let valorComDesconto = valorProdutos - desconto;

    // Total final
    let valorTotal = valorComDesconto + TAXA_ENTREGA;

    // Exibir resumo
    console.log("\n===== RESUMO DO PEDIDO =====");
    console.log(`Cliente: ${nomeCliente}`);
    console.log(`Quantidade de itens: ${quantidade}`);
    console.log(`Preço unitário: R$ ${PRECO_PRODUTO.toFixed(2)}`);
    console.log(`Valor dos produtos: R$ ${valorProdutos.toFixed(2)}`);
    console.log(`Desconto aplicado: R$ ${desconto.toFixed(2)}`);
    console.log(`Frete: R$ ${TAXA_ENTREGA.toFixed(2)}`);
    console.log("-----------------------------");
    console.log(`TOTAL: R$ ${valorTotal.toFixed(2)}`);
    console.log("=============================");
}