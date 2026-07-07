
const tabuadaArray = require('../src/TabuadaArray')

const massaTabuada = [

[2, ['2 x 0 = 0', '2 x 1 = 2', '2 x 2 = 4', '2 x 3 = 6', 
    '2 x 4 = 8', '2 x 5 = 10', '2 x 6 = 12', '2 x 7 = 14', 
    '2 x 8 = 16', '2 x 9 = 18', '2 x 10 = 20']],

[4, ['4 x 0 = 0', '4 x 1 = 4', '4 x 2 = 8', '4 x 3 = 12',
    '4 x 4 = 16', '4 x 5 = 20', '4 x 6 = 24', '4 x 7 = 28',
    '4 x 8 = 32', '4 x 9 = 36', '4 x 10 = 40']],
    
[-2, ['-2 x 0 = 0', '-2 x 1 = -2', '-2 x 2 = -4', '-2 x 3 = -6', 
    '-2 x 4 = -8', '-2 x 5 = -10', '-2 x 6 = -12', '-2 x 7 = -14', 
    '-2 x 8 = -16', '-2 x 9 = -18', '-2 x 10 = -20']],

[4.1, ['4.1 x 0 = 0', '4.1 x 1 = 4.1', '4.1 x 2 = 8.2', '4.1 x 3 = 12.3', 
    '4.1 x 4 = 16.4', '4.1 x 5 = 20.5', '4.1 x 6 = 24.6', '4.1 x 7 = 28.7', 
    '4.1 x 8 = 32.8', '4.1 x 9 = 36.9', '4.1 x 10 = 41']]    

]

const massaValorInvalido = [

['5'],
['II'],
[[]],
[Infinity],
[NaN]

]


test.each(massaTabuada)('Gerar tabuada do número %i', (valor, resultadoEsperado) =>{

    const resultadoObtido = tabuadaArray.multiplicacao(valor)

    expect(resultadoObtido).toEqual(resultadoEsperado)

})

test.each(massaValorInvalido)('Retornar erro com valor inválido', (valor) => {

expect(() => tabuadaArray.multiplicacao(valor)).toThrow('Informe um valor numérico válido')

},)

