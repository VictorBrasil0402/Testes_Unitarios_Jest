
const multiplicacao = (valor) => {

    if(!Number.isFinite(valor)){
        throw new Error('Informe um valor numérico válido')
    } 

    const tabuada = []

    for(let i = 0; i <= 10; i++){

        const resultado = Number((valor * i).toFixed(3))
        tabuada.push(`${valor} x ${i} = ${resultado}`)

    }

    return tabuada

}

module.exports = {multiplicacao}