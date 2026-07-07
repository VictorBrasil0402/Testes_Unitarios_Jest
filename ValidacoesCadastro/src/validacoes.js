const processarEmail = (email) => {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!regex.test(email)) {
        throw new Error('E-mail inválido')
    }

    return email
}

const processarCEP = (cep) => {

    if (!/^\d{8}$/.test(cep)) {
        throw new Error('CEP deve conter 8 dígitos numéricos')
    }

    return cep.replace(/(\d{5})(\d{3})/, '$1-$2')
}

const processarCPF = (cpf) => {

    const regex = /^\d{11}$/

    if (!regex.test(cpf)){
        throw new Error('CPF inválido')
    }

    return cpf.replace(
        /(\d{3})(\d{3})(\d{3})(\d{2})/,
        '$1.$2.$3-$4'
    )
}

const processarCelular = (numero) => {

    const regex = /^\d{2}9\d{8}$/

    if (!regex.test(numero)){
        throw new Error('Telefone celular inválido')
    }

    return numero.replace(
        /(\d{2})(\d{5})(\d{4})/,
        '($1) $2-$3'
    )
}

module.exports = {
    processarEmail,
    processarCEP,
    processarCPF,
    processarCelular
}
