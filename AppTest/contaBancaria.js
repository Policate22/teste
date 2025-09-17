function debitarSaldo(entrada, saldo)
{
    return saldo - entrada;
}
 
function creditarSaldo(entrada,saldo){
    return saldo + entrada
}
 
function soma (a,b){
    return a + b
}
 
 
// Exercício 1: Depósito simples
function deposito(saldo, entrada){
    return saldo + entrada
}
 
 
// Exercício 2: Saque simples
function saque (saldo, entrada){
    return saldo - entrada
}
 
 
// Exercício 3: Transferência entre contas
function transferencia(saldo1, saldo2, entrada) {
    const novoSaldo1 = saldo1 - entrada;
    const novoSaldo2 = saldo2 + entrada;
    return [novoSaldo1, novoSaldo2];
}
 
 
// Exercício 4: Saldo maior que um valor
function saldoMaior(saldo,entrada){
    return saldo + entrada
}
 
 
// Exercício 5: Saldo mínimo exigido
function saldoMinimo(saldo,entrada){
    return saldo - entrada
}
 
// Exercício 6: Conta no limite
function contaLimite(saldo, entrada){
    return saldo - entrada
}
 
 
// Exercício 7: Conta zerada
function contaZerada(saldo,entrada){
    return saldo - entrada
}
 
 
// Exercício 8: Correção de arredondamento em juros
function arredondamentoJuros(){
 
}
 
module.exports = {
    creditarSaldo,
    debitarSaldo,
    soma,
    deposito,
    saque,
    transferencia,
    saldoMaior,
    saldoMinimo,
    contaLimite,
    contaZerada,
    arredondamentoJuros
}