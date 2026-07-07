
const areaQuadrado = (lado) => {

    if (lado < 0){

        throw new Error('Lado do quadrado não pode ser negativo')

    }

    return lado ** 2

}


const areaParalelogramo = (base, altura) => {

    if (base < 0 || altura < 0){

        throw new Error('Base e altura do paralelogramo não podem ser negativos')       

    }

    return base * altura        

}


const areaTriangulo = (base, altura) => {

    if (base < 0 || altura < 0){

        throw new Error('Base e altura do triângulo não podem ser negativos')        

    }

    return (base * altura) / 2

}


module.exports = {

    areaQuadrado,
    areaParalelogramo,
    areaTriangulo

}