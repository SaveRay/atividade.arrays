//11
let valores = [29.90, 54.00, 15.50, 80.00]

function fnSomarValores(valores) {
    let soma = 0
    valores.forEach((valores) => {
        soma = soma += valores
    })

    console.log(`O valor total é: R$${soma}`)
}
fnSomarValores(valores);


//12
let notas = [6.5, 5.0, 7.5, 6.0]
function fnValidarMediaAluno(notas) {
    let media = 0
    let somaAluno = 0
    notas.forEach((notas) => {
        somaAluno = somaAluno + notas
    })
    media = somaAluno / notas.length
    console.log(`A média do aluno(a) é: ${media}`)
}
fnValidarMediaAluno(notas);


//13
let idades = [14, 18, 25, 16, 32, 17, 19]
function fnValidarMaiorDeIdade(idades) {

    let maiorIdade = idades.filter(idades => idades >= 18)
    console.log(`Os maiores de idade são: ${maiorIdade}`)
}
fnValidarMaiorDeIdade(idades);


//14
let logins = ["joao.silva", "maria.souza", "pedro.lima"]
function fnValidarLogin(logins, novoLogin) {

    if (!logins.includes(novoLogin)) {
        logins.push(novoLogin)
        console.log(`Login confirmado! SEJA BEM VINDO ${novoLogin}!`)
    } else {
        console.log("Login ja existente! Tente novamente")
        return
    }
}
fnValidarLogin(logins, "julia.lima");


//15
let precos = [100, 200, 50, 80]
function fnDescontoPreco(precos) {

    precos.forEach((precos) => {
        let desconto = precos * 0.15
        console.log(`O preços original é: R$ ${precos}`)
        console.log(`O preço com desconto é: R$ ${desconto}`)
    })
}
fnDescontoPreco(precos);


//16
let numeros = [12, 7, 5, 20, 33, 8, 11, 4]
function fnValidarImparPar(numeros) {
    let numeroPar = []
    let numeroImpar = []
    numeros.forEach((num) => {
        if (num % 2 == 0) {
            numeroPar.push(num)

        } else {
            numeroImpar.push(num)
        }
    })
    console.log(`Os numeros pares são: ${numeroPar}`)
    console.log(`Os numeros impares são: ${numeroImpar}`)
}
fnValidarImparPar(numeros)


//17
let temperaturas = [22, 29, 18, 31, 24, 19]
function fnMonitoramentoTemperatura(temperaturas) {
    let maior = temperaturas[0]
    let menor = temperaturas[0]

    temperaturas.forEach((temp) => {
        if (temp > maior) {
            maior = temp
        }

        if (temp < menor) {
            menor = temp
        }
    })
    console.log(`A maior temperatura é: ${maior}°`)
    console.log(`A menor temperatura é: ${menor}°`)
}
fnMonitoramentoTemperatura(temperaturas)


//18
let pedidos = ["Hambúrguer", "Batata Frita", "Refrigerante", "Sobremesa"]
function fnCancelarPedido(pedidos) {
    let indice = pedidos.indexOf("Batata Frita")
    pedidos.splice(indice, 1)
    console.log(`Pedido Atualizado:` + pedidos)

}
fnCancelarPedido(pedidos);


//19
let nomes = ["Amanda", "Carlos", "Arthur", "Bruna", "Alice", "Diego"]
function fnValidarNomesComA(nomes) {
    let nomesComA = nomes.filter(nome => nome.includes("A"))
    console.log(`Os nomes que começam com "A" são: ${nomesComA}`)
}
fnValidarNomesComA(nomes);


//20
let estoque = ["Notebook com 4", "Webcam com 0", "Mousepad com 12", "Cabo HDMI com 0"]
function fnValidarEstoqueDisponivel(estoque) {
    estoque.forEach((produto) => {
        let palavra = produto.split(" com ")
        let quantidade = Number(palavra[1]);

        if (quantidade > 0) {
            console.log(`O produto ${produto} ainda tem estoque!`)
        }
    })
}
fnValidarEstoqueDisponivel(estoque);






