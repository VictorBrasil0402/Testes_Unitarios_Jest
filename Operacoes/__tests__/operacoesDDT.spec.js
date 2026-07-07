
const operacoes = require('../src/operacoes')

const massaSoma = [
    
    [2, 6, 8],
    [-4, 2, -2],
    [3, -6, -3],
    [2.5, 1, 3.5],
    [4, 2.2, 6.2]
]

const massaSomaIncompleta = [
    
    [12],
    []
]

const massaSubtracao = [
   
    [9, 5, 4],
    [-6, 8, -14],
    [-2, -5, 3],
    [12, -4, 16],
    [4.5, 3, 1.5],
    [8, 5.2, 2.8]
]

const massaSubtracaoIncompleta = [

    [5],
    []
]

const massaMultiplicacao = [

    [4, 7, 28],
    [-1, 5, -5],
    [2, -9, -18],
    [3.8, 1, 3.8],
    [2, 2.5, 5]
]

const massaMultiplicacaoIncompleta = [

    [9],
    []
]


const massaDivisao = [

    [8, 2, 4],
    [-2, 2, -1],
    [12, -4, -3],
    [4.5, 2, 2.25],
    [3, 1.5, 2]
]

const massaDivisaoIncompleta = [

    [7],
    []
]

const massaDivisaoInvalida = [

    [10, 0]

]


describe('Testes de Operações Matemáticas DDT', () =>{


describe('Soma', () =>{    


test.each(massaSoma)('Soma: %f + %f = %f', (valor1, valor2, resultadoEsperado) =>{

    const resultadoObtido = operacoes.soma(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})



test.each(massaSomaIncompleta)('Retornar erro com operação de soma incompleta', (...valores) =>{

    expect(() => operacoes.soma(...valores)).toThrow('Informe no mínimo 2 números')

})

})


describe('Subtração', () =>{


test.each(massaSubtracao)('Subtração: %f - %f = %f', (valor1, valor2, resultadoEsperado) =>{

    const resultadoObtido = operacoes.subtracao(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})


test.each(massaSubtracaoIncompleta)('Retornar erro com operação de subtração incompleta', (...valores) =>{

    expect(() => operacoes.subtracao(...valores)).toThrow('Informe no mínimo 2 números')

})

})


describe('Multiplicação', () =>{


test.each(massaMultiplicacao)('Multiplicação: %f * %f = %f', (valor1, valor2, resultadoEsperado) =>{

    const resultadoObtido = operacoes.multiplicacao(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})


test.each(massaMultiplicacaoIncompleta)('Retornar erro com operação de multiplicação incompleta', (...valores) =>{

    expect(() => operacoes.multiplicacao(...valores)).toThrow('Informe no mínimo 2 números')

})

})


describe('Divisão', () =>{


test.each(massaDivisao)('Divisão: %f / %f = %f', (valor1, valor2, resultadoEsperado) =>{

    const resultadoObtido = operacoes.divisao(valor1, valor2)

    expect(resultadoObtido).toBe(resultadoEsperado)

})


test.each(massaDivisaoIncompleta)('Retornar erro com operação de divisão incompleta', (...valores) =>{

    expect(() => operacoes.divisao(...valores)).toThrow('Informe no mínimo 2 números')

})


test.each(massaDivisaoInvalida)('Retornar erro com divisão por zero', (...valores) =>{

    expect(() => operacoes.divisao(...valores)).toThrow("Não é possível dividir por zero")

})

})

})
