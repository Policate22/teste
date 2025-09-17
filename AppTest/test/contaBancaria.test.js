const {debitarSaldo, creditarSaldo, soma, deposito, saque, transferencia, saldoMaior, saldoMinimo, contaLimite, contaZerada, arredondamentoJuros } = require("../contaBancaria.js")
 
 
test('50 - 100 retorna 50', () =>{
    expect(debitarSaldo(50, 100)).toBe(50)
})
 
test('50 + 100 return 150', () => {
    expect(creditarSaldo(50,100)).toBeGreaterThan(100)
})
 
test('2 + 3 retorna a 5',() =>{
    expect(soma(2,3)).toBe(5)
})
 
 
 
// Exercício 1: Depósito simples
test('0 + 100 retorna 100', () => {
    expect(deposito(0,100)).toBe(100)
})
 
 
// Exercício 2: Saque simples
test('200 - 50 retorna 150', () =>{
    expect(saque(200,50)).toBe(150)
})
 
 
// Exercício 3: Transferência entre contas
test('500 - 100 retorna 400, 200 + 100 retorna 300', () => {
    const [novoSaldo1, novoSaldo2] = transferencia(500, 200, 100);
    expect(novoSaldo1).toBe(400);  
    expect(novoSaldo2).toBe(300)
});
 
 
// Exercício 4: Saldo maior que um valor
test('saldo maior que 500',() => {
    expect(saldoMaior(0, 1000)).toBeGreaterThan(500)
})
 
 
// Exercício 5: Saldo mínimo exigido
test('saldo maior ou igual a 50', () => {
    expect(saldoMinimo(100,45)).toBeGreaterThanOrEqual(50)
})
 
 
// Exercício 6: Conta no limite
test('saldo menor que 10', () => {
    expect(contaLimite(100, 95)).toBeLessThan(10)
})
 
 
// Exercício 7: Conta zerada
test('300 - 300 retorna 0 ou menor que 0', () =>{
    expect(contaZerada(300,300)).toBeLessThanOrEqual(0)
})
 
 
// Exercício 8: Correção de arredondamento em juros
 