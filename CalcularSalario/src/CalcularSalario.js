
class Funcionario{


    constructor (salarioBase){

        if (new.target === Funcionario){

            throw new Error('Classe abstrata não pode ser instanciada');
        }

    this.salarioBase = salarioBase;

    }

    calcularSalario(){

        throw new Error('Método calcularSalario() deve ser implementado');
    }

}


class Desenvolvedor extends Funcionario{

    #bonus = 20;

    constructor(nome, salarioBase){

    super(salarioBase);

    this.nome = nome;

    }

    calcularSalario (){

        return this.salarioBase + ((this.salarioBase  * this.#bonus)  / 100);

    }

}



class Gerente extends Funcionario{

    #bonus = 50;

    constructor(nome, salarioBase){
        
        super(salarioBase);

        this.nome = nome;

    }

    calcularSalario(){

        return this.salarioBase + ((this.salarioBase * this.#bonus) / 100);

    }

}


module.exports = {

Funcionario,
Desenvolvedor,
Gerente

}
