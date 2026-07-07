
const operacoes = require('../src/operacoes')


describe('Testes de Operações Matemáticas', () =>{


describe('Soma', () =>{


test('Calcular soma', () =>{

    const valor1 = 5
    const valor2 = 10
    const resultadoEsperado = 15

    const resultadoObtido = operacoes.soma(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})

test('Retornar erro com operação de soma incompleta', () => {

    const valor = 2

    expect(() => operacoes.soma(valor)).toThrow('Informe no mínimo 2 números')

})

})


describe('Subtração', () =>{


test('Calcular subtração', () =>{

    const valor1 = 12
    const valor2 = 8
    const resultadoEsperado = 4

    const resultadoObtido = operacoes.subtracao(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})


test('Retornar erro com operação de subtração incompleta', () => {

    const valor = 8
    
    expect(() => operacoes.subtracao(valor)).toThrow('Informe no mínimo 2 números')

})

})


describe('Multiplicação', () =>{


test('Calcular multiplicação', () => {

    const valor1 = 9
    const valor2 = 6
    const resultadoEsperado = 54

    const resultadoObtido = operacoes.multiplicacao(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})


test('Retornar erro com operação de multiplicação incompleta', () =>{

    const valor = 7

    expect(() => operacoes.multiplicacao(valor)).toThrow('Informe no mínimo 2 números')

})

})


describe('Divisão', () =>{


test('Calcular divisão', () => {

    const valor1 = 6
    const valor2 = 3
    const resultadoEsperado = 2

    const resultadoObtido = operacoes.divisao(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)
    
})


test('Retornar erro com divisão por zero', () =>{

    const valor1 = 8
    const valor2 = 0

    expect(() => operacoes.divisao(valor1, valor2)).toThrow('Não é possível dividir por zero')

})


test('Retornar erro com operação de divisão incompleta', () => {

    const valor = 4

    expect(() => operacoes.divisao(valor)).toThrow('Informe no mínimo 2 números')

})

})

})