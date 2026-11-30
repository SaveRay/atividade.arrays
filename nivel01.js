//1

function fnExibirChamada() {
    let alunos = ["Ana", "Bruno", "Carla", "Diego", "Elena"]

    alunos.forEach((alunos, indice) => {
        console.log((indice + 1) + "° aluno(a): " + alunos)
    })
    console.log("Primeiro aluno(a): " + alunos[0])
    console.log("Ultimo aluno(a): " + alunos[alunos.length - 1])
    console.log("TOTAL de estudantes: " + alunos.length)

}
fnExibirChamada();


//2

let carrinho = ["Teclado Mecânico", "Mouse Gamer"]

function fnAdicionarProduto(carrinho, novoItem) {
    carrinho.push(novoItem)
    console.log("Carrinho ATUALIZADO: " + carrinho)
}
fnAdicionarProduto(carrinho, "Headset USB");


//3

let filaPaciente = ["Marcos", "Juliana", "Roberto"]

function fnEncaixarPrioridade(filaPaciente, nomePaciente) {
    filaPaciente.unshift(nomePaciente)
    console.log("Fila Atualizada: " + filaPaciente)
}
fnEncaixarPrioridade(filaPaciente, "Dona Clara(Idosa)")


//4

let filaPacienteAtualizada = ["Dona Clara (Idosa)", "Marcos", "Juliana", "Roberto"]

function fnChamarProximo(filaPacienteAtualizada) {

    let chamado = filaPacienteAtualizada.shift();
    console.log("Paciente chamado:" + chamado)
    console.log("Restante da fila:" + filaPacienteAtualizada)
}
fnChamarProximo(filaPacienteAtualizada);


//5

let listaAfazeres = ["Escreveu título", "Aplicou negrito", "Inseriu tabela"]

function fnDesfazerAcao(listaAfazeres) {
    listaAfazeres.pop();
    console.log("Restante das ações: " + listaAfazeres)
}
fnDesfazerAcao(listaAfazeres);


//6

let estoqueItens = ["Camiseta", "Calça", "Tênis", "Boné"]

function fnVerificarEstoque(estoqueItens) {
    console.log("Quantidade total de itens do estoque é: " + estoqueItens.length)
}
fnVerificarEstoque(estoqueItens);


//7

let listaConvidados = ["Lucas", "Mariana", "Thiago", "Beatriz"]
function fnValidarConvidadosLista(listaConvidados, nome) {

    if (listaConvidados.includes(nome)) {
        console.log(`${nome} esta AUTORIZADO(a) para entrar!`)
    } else {
        console.log(`${nome} esta NEGADO(a) para entrar!"`)
    }
}
fnValidarConvidadosLista(listaConvidados, "Mariana");
fnValidarConvidadosLista(listaConvidados, "Rafael");


//8 

let lista = ["Arroz", "Feijão", "Açúcar", "Café", "Sal"]
function fnConsultarCorredor(lista, item) {

    if (lista.includes(item) == true) {
        let posicaoItem = lista.indexOf(item) + 1
        console.log(`O ${item} esta no corredor ${posicaoItem}`)
    } else {
        console.log(`O ${item} NÃO foi encontrado!`)
    }
}

fnConsultarCorredor(lista, "Macarrão")
fnConsultarCorredor(lista, "Café")


//9

let basePreco = [15.00, 25.00, 40.00]
function fnAtualizarPreco(lista, indice, novoValor) {
    if ((lista.length - 1) < indice) {
        console.log(`O produto não encontrado`)
    }
    lista[indice] = novoValor
    console.log(`Novos valores de preços ${lista}`)
}

fnAtualizarPreco(basePreco, 1, 28.50)


//10

function fnCriarBoletim(nota1, nota2, nota3) {
    let notas = []
    notas.push(nota1)
    notas.push(nota2)
    notas.push(nota3)
    console.log(`As notas do estudante é: ${nota1}, ${nota2}, ${nota3}`)
}
fnCriarBoletim(8.0, 7.5, 9.0)