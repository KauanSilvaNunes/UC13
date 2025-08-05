function dividir(valor1,valor2){
    return (valor1/valor2);
};

function somar(valor1,valor2){
    return (valor1+valor2);
};

function multiplicar(valor1,valor2){
    return valor1*valor2;
};

function subtrair(valor1,valor2){
    return (valor1-valor2);
};


module.exports={
    soma:somar,
    divisao:dividir,
    multiplicacao:multiplicar,
    subtracao:subtrair
}