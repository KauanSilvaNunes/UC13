// var pessoa={
//     nome:"carlos",
//     idade:18,
//     salario:45000,
//     endereco:{
//         rua:"Carlos Silva",
//         numero:"23",
//         cep:"08555-123",
//         bairro:"Silva Rocha",
//         cidade:"Santana"
//     }
// }

// function verificar_salario(salario){
//     if ((salario/100*30) >= 2300){
//         return true
//     }else{
//         return false
//     }
// }

// function verificar_idade(idade){
//     if (idade>=18){
//         return true
//     }else{
//         return false
//     }
// }


// function verificar_compra_carro(pessoa){
//     if (Verificar_idade(pessoa.idade) && Verificar_salario(pessoa.salario)){
//         return console.log("Essa pessoa atende os requisitos para compra")
//     }else if(Verificar_salario(pessoa.salario)===false){
//         return console.log("O salario dessa pessoa não atende o requisito")
//     }else if(Verificar_idade(pessoa.idade)===false){
//         return console.log("A idade dessa pessoa não atende o requisito")
//     }
// }

// console.log(Verificar_compra_carro(pessoa))








var pessoa={
    nome:"Carlos",
    nascimento:2000,
    estadoCivil:"Casado",
    calcularIdade: function(){
        return 2025-this.nascimento
        }
}

console.log(pessoa.calcularIdade())