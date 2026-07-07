

const areaFiguras = require('../src/AreaFiguras')


describe('Testes de Áreas do Quadrado, Paralelogramo e Triângulo', () => {


describe('Área do Quadrado', () => {


test('Calcular área do quadrado', () => {

const lado = 10
const resultadoEsperado = 100

const resultadoObtido = areaFiguras.areaQuadrado(lado)

expect(resultadoObtido).toBe(resultadoEsperado);

})


test('Retornar erro com lado do quadrado negativo', () => {

const lado = -3

expect(() => areaFiguras.areaQuadrado(lado)).toThrow('Lado do quadrado não pode ser negativo')

})

})


describe('Área do Paralelogramo', () => {


test('Calcular área do Paralelogramo', () => {

const base = 30
const altura = 20
const resultadoEsperado = 600

const resultadoObtido = areaFiguras.areaParalelogramo(base, altura)

expect(resultadoObtido).toBe(resultadoEsperado)

})


test('Retornar erro com base do paralelogramo negativa', () => {

const base = -15
const altura = 20

expect(() => areaFiguras.areaParalelogramo(base, altura)).toThrow('Base e altura do paralelogramo não podem ser negativos')

})


test('Retornar erro com altura do paralelogramo negativa', () => {

const base = 12
const altura = -8

expect(() => areaFiguras.areaParalelogramo(base, altura)).toThrow('Base e altura do paralelogramo não podem ser negativos')

})

})


describe('Área do Triângulo', () => {


test('Calcular área do triângulo', () => {

const base = 32
const altura = 54
const resultadoEsperado = 864

const resultadoObtido = areaFiguras.areaTriangulo(base, altura)

expect(resultadoObtido).toBe(resultadoEsperado)

})


test('Retornar erro com base do triângulo negativa', () => {

const base = -20
const altura = 70

expect(() => areaFiguras.areaTriangulo(base, altura)).toThrow('Base e altura do triângulo não podem ser negativos')

})

})


test('Retornar erro com altura do triângulo negativa', () =>{

const base = 5
const altura = -3

expect(() => areaFiguras.areaTriangulo(base, altura)).toThrow('Base e altura do triângulo não podem ser negativos')

})

})


