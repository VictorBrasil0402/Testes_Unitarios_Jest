
const {Funcionario, Desenvolvedor, Gerente} = require('../src/CalcularSalario')

describe('Testes de Cálculo de Salários de Funcionários', () => {


describe('Salário de Desenvolvedor', () => {

test('Calcular salário de desenvolvedor com bônus de 20%', () => {

const desenvolvedor1 = new Desenvolvedor('Desenvolvedor', 3000)

// 3000 + 20% = 3600

expect(desenvolvedor1.calcularSalario()).toBe(3600)

})

})


describe('Salário de Gerente', () => {

test('Calcular salário de gerente com bonus de 50%', () => {

const gerente1 = new Gerente('Gerente', 6000)

// 6000 + 50% = 9000

expect(gerente1.calcularSalario()).toBe(9000)

})

})

})



