//criando classes

/*
não pode ter numero no inicio de nenhum desses

camelCase = funções
snake_case = 
PascalCase = 
kebab-case = pastas

*/
class Pessoa {
    constructor(nomePessoa, idadePessoa, profissaoPessoa) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    }

    quemSouEu() {
        return `Oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}`
    }
    meuEndereço(){
        return `Meu endereço é ${this.lougradouro} numero ${this.nCasa}`
    }
    atualizaProfissao(novaProfissao) {
        if (novaProfissao == "") {
            console.log("por favor informe uma profissão valida!");
            return false

        }

        this.profissao = novaProfissao
    }

    atualizarEndereco(lougradouro, nCasa) {
        if (lougradouro != "" && nCasa >= 0) {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não cadastrado, por favor revisar")
        }
    }


}



let pessoa1 = new Pessoa("Ana", 16, "Estudante")
let pessoa2 = new Pessoa("Arthur", 17, "Marceneiro")

pessoa1.profissao = "Programador"
console.log(pessoa1.quemSouEu())

pessoa1.atualizarEndereco("Rua Padre Manoel", 10)

console.log(pessoa2.quemSouEu());
pessoa2.atualizarEndereco("Rua Angelino", -5)

console.log(pessoa1.meuEndereço());

 