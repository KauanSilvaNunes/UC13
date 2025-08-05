const funcoesAluno=require("../alunos")

function mensagemAluno(aluno){
    return console.log(`O aluno ${aluno.nome} está ${funcoesAluno.verificarSituacao(aluno)}`)
}

module.exports= mensagemAluno