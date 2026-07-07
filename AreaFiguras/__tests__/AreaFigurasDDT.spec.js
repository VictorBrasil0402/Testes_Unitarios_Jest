const areaFiguras = require('../src/AreaFiguras')


const areaQuadrado = [

[4, 16],
[5.2, 27.04],
[0, 0]

]

const areaQuadradoDimensaoNegativa = [

[-2]

]

const areaParalelogramo = [

[12, 20, 240],
[5.6, 7, 39.2],
[8, 6.4, 51.2],
[10, 0, 0],
[0, 30, 0]

]

const areaParalelogramoDimensaoNegativa = [

[8, -6],
[-5, 18],
[-4, -15]

]

const areaTriangulo = [

[22, 30, 330],
[4.4, 8, 17.6],
[7, 6.3, 22.05],
[5, 0, 0],
[0, 6, 0]

]

const areaTrianguloDimensaoNegativa = [

[10, -19],
[-2, 14],
[-25, -30]

]


describe('Testes de Áreas do Quadrado, Paralelogramo e Triângulo DDT', () => {


describe('Área do quadrado', () => {


test.each(areaQuadrado)('Área: %f ** 2 = %f', (lado, resultadoEsperado) => {

const resultadoObtido = areaFiguras.areaQuadrado(lado)

expect(resultadoObtido).toBeCloseTo(resultadoEsperado, 2)

})


test.each(areaQuadradoDimensaoNegativa)('Retornar erro com dimensão do quadrado negativa', (lado) => {

expect(() => areaFiguras.areaQuadrado(lado)).toThrow('Lado do quadrado não pode ser negativo')

})

})


describe('Área do Paralelogramo', () =>{


test.each(areaParalelogramo)('Área: %f * %f = %f', (base, altura, resultadoEsperado) => {

const resultadoObtido = areaFiguras.areaParalelogramo(base, altura)

expect(resultadoObtido).toBeCloseTo(resultadoEsperado, 2)

})


test.each(areaParalelogramoDimensaoNegativa)('Retornar erro com dimensão do paralelogramo negativa', (base, altura) => {

expect(() => areaFiguras.areaParalelogramo(base, altura)).toThrow('Base e altura do paralelogramo não podem ser negativos')

})

})


describe('Área do Triângulo', () => {


test.each(areaTriangulo)('Área: (%f * %f) / 2 = %f', (base, altura, resultadoEsperado) => {

const resultadoObtido = areaFiguras.areaTriangulo(base, altura)

expect(resultadoObtido).toBeCloseTo(resultadoEsperado, 2)

})


test.each(areaTrianguloDimensaoNegativa)('Retornar erro com dimensão do triângulo negativa', (base, altura) => {

expect(() => areaFiguras.areaTriangulo(base, altura)).toThrow('Base e altura do triângulo não podem ser negativos')

})

})

})


