

const soma = (...valores) =>{

    if (valores.length < 2){
        throw new Error('Informe no mínimo 2 números')
    }

    return valores.reduce((total, valores) => total + valores)
    
}


const subtracao = (...valores) => {

    if (valores.length < 2){
        throw new Error('Informe no mínimo 2 números')
    }

    return valores.reduce((total, valores) => total - valores)
    
}


const multiplicacao = (...valores) => {

    if (valores.length < 2){
        throw new Error('Informe no mínimo 2 números')
    }

    return valores.reduce((total, valores) => total * valores)
    
}


const divisao = (...valores) =>{

    if (valores.length < 2){
        throw new Error('Informe no mínimo 2 números')
    }

    if(valores.slice(1).includes(0)){
        throw new Error('Não é possível dividir por zero')
    }

    return valores.reduce((total, valores) => total / valores)
    
}

module.exports = {
    soma,
    subtracao,
    multiplicacao,
    divisao
}

