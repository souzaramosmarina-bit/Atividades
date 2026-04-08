// PREÇOS
const precoGasolina = 6.69;
const precoEtanol = 5.89;
const precoDiesel = 6.20;



const formatarMoeda = (valor) => {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};



const atualizarValor = () => {
    let tipo = document.getElementById("combustivel").value;
    let litrosInput = document.getElementById("litros").value;

  
    if (tipo === "") {
        alert("Selecione um tipo de combustível!");
        return;
    }

    if (litrosInput === "") {
        alert("Digite a quantidade de litros!");
        return;
    }

    let litros = parseFloat(litrosInput);

    if (isNaN(litros)) {
        alert("Digite apenas números válidos!");
        return;
    }

    if (litros <= 0) {
        alert("Digite um valor maior que zero!");
        return;
    }


    let precoPorLitro;

    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGasolina;
            break;
        case "etanol":
            precoPorLitro = precoEtanol;
            break;
        case "diesel":
            precoPorLitro = precoDiesel;
            break;
        default:
            alert("Escolha uma opção válida!");
            return;
    }

    calcularAbastecimento(precoPorLitro, litros);
};



const calcularAbastecimento = (precoCombustivel, litros) => {
    let valorTotal = precoCombustivel * litros;


    let valorFormatado = formatarMoeda(valorTotal);

    document.getElementById("resultado").textContent = valorFormatado;
};



const tipo = document.getElementById("combustivel");
const litros = document.getElementById("litros");

tipo.addEventListener("change", atualizarValor);
litros.addEventListener("input", atualizarValor);


litros.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        atualizarValor();
    }
});