function calcularIMC() {
    while (true) {  
        try {
            let peso_str = prompt("Qual é o seu peso em kg? ");
            let peso = parseFloat(peso_str.replace(',', '.'));  

            let altura_str = prompt("Qual é a sua altura em metros (ex: 1.75)? ");
            let altura = parseFloat(altura_str.replace(',', '.'));

           
            if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura)) {
                alert("Erro: Peso e altura devem ser valores numéricos positivos. Tente novamente.");
                continue;  
            } else {
                break;  
            }
        } catch (e) {
            alert("Erro: Insira um valor numérico para peso e altura. Tente novamente.");
            continue;  
        }
    }

    let imc = peso / (altura ** 2);  
    alert(`Seu IMC é: ${imc.toFixed(2)}`);  

    if (imc < 18.5) {
        alert("Classificação: Abaixo do peso");
    } else if (imc >= 18.5 && imc < 25) {
        alert("Classificação: Peso normal");
    } else if (imc >= 25 && imc < 30) {
        alert("Classificação: Sobrepeso");
    } else if (imc >= 30 && imc < 35) {
        alert("Classificação: Obesidade grau I");
    } else if (imc >= 35 && imc < 40) {
        alert("Classificação: Obesidade grau II");
    } else {
        alert("Classificação: Obesidade grau III");
    }
}

calcularIMC();

