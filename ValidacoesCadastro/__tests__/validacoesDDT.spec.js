const validacoes = require('../src/validacoes')

const massaEmail = [
    ['cassio_rios3@icloud.com'],
    ['fernandasoriano112@gmail.com'],
    ['guilherme_marques723@hotmail.com']
]

const massaEmailInvalido = [
    ['dayana_simoes@yahoo'],
    ['wallacecastro@'],
    ['@live.com'],
    ['brenolaporte@@hotmail.com']
]

const massaCEP = [
    ['66846490', '66846-490'],
    ['23066182', '23066-182'],
    ['88131030', '88131-030']
]

const massaCEPInvalido = [
    ['5906926'],
    ['6787!582'],
    ['.438.219'],
    ['924876aP']
]

const massaCPF = [
    ['22606396073', '226.063.960-73'],
    ['39811367051', '398.113.670-51'],
    ['88716325087', '887.163.250-87']
]

const massaCPFInvalido = [
    ['739737440'],
    ['356443910$1'],
    ['35644391q2t'],
    ['457-06-5-70']
]

const massaCelular = [
    ['79997449771', '(79) 99744-9771'],
    ['48993315888', '(48) 99331-5888'],
    ['89988406740', '(89) 98840-6740']
]

const massaCelularInvalido = [
    ['56728823'],
    ['214824850'],
    ['7128#1852'],
    ['gx9672872'],
    [')2(1-8-4-640']
]

describe('Validações de Dados de Cadastro', () => {

    test.each(massaEmail)('Processar e-mail: %s', (email) => {

        expect(validacoes.processarEmail(email)).toBe(email)
    })

    test.each(massaEmailInvalido)('Retornar erro para e-mail inválido', (email) => {

        expect(() => validacoes.processarEmail(email)).toThrow('E-mail inválido')
    })

    test.each(massaCEP)('Processar CEP: %s', (cep, resultadoEsperado) => {
        
        const resultadoObtido = validacoes.processarCEP(cep)

        expect(resultadoObtido).toBe(resultadoEsperado)
    })

    test.each(massaCEPInvalido)('Retornar erro para CEP inválido', (cep) => {

        expect(() => validacoes.processarCEP(cep)).toThrow('CEP deve conter 8 dígitos numéricos')
    })

    test.each(massaCPF)('Processar CPF: %s', (cpf, resultadoEsperado) => {

        const resultadoObtido = validacoes.processarCPF(cpf)

        expect(resultadoObtido).toBe(resultadoEsperado)
    })

    test.each(massaCPFInvalido)('Retornar erro para CPF inválido', (cpf) => {

        expect(() => validacoes.processarCPF(cpf)).toThrow('CPF inválido')
    })

    test.each(massaCelular)('Processar celular: %s', (numero, resultadoEsperado) => {

        const resultadoObtido = validacoes.processarCelular(numero)

        expect(resultadoObtido).toBe(resultadoEsperado)
    })

    test.each(massaCelularInvalido)('Retornar erro para número de telefone celular inválido', (numero) => {

        expect(() => validacoes.processarCelular(numero)).toThrow('Telefone celular inválido')
    })
})