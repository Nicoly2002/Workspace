function verificarDados() {
    // Obter valores do formulário
    const nome = document.getElementById('nome').value;
    const anoNascimento = parseInt(document.getElementById('anoNascimento').value);
    
    // Validar entrada
    if (!nome || !anoNascimento) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Validar ano de nascimento
    const anoAtual = new Date().getFullYear();
    if (anoNascimento < 1900 || anoNascimento > anoAtual) {
        document.getElementById('erroAno').style.display = 'block';
        return;
    } else {
        document.getElementById('erroAno').style.display = 'none';
    }
    
    // Obter ano atual usando objeto Date
    const dataAtual = new Date();
    const anoAtualCalculo = dataAtual.getFullYear();
    
    // Operador matemático: calculando a idade
    const idade = anoAtualCalculo - anoNascimento;
    
    // Operador lógico: verificando condições
    const maiorDeIdade = idade >= 18;
    const podeSeAposentar = idade >= 65;
    
    // Estrutura if/else para status de maioridade
    let statusMaioridade;
    if (maiorDeIdade) {
        statusMaioridade = "Maior de idade";
    } else {
        statusMaioridade = "Menor de idade";
    }
    
    // Operador ternário para status de aposentadoria
    const statusAposentadoria = podeSeAposentar ? 
        "✅ Pode se aposentar" : 
        "❌ Ainda não pode se aposentar";
    
    // Exibir resultados no HTML
    document.getElementById('resultadoNome').textContent = nome;
    document.getElementById('resultadoIdade').textContent = idade;
    document.getElementById('resultadoStatus').textContent = statusMaioridade;
    document.getElementById('resultadoAposentadoria').textContent = statusAposentadoria;
    
    // Operador lógico (&&) para observação adicional
    const observacao = document.getElementById('observacao');
    if (idade >= 18 && idade < 65) {
        observacao.textContent = "🔍 Você está em idade ativa para trabalho";
    } else if (idade < 18) {
        observacao.textContent = "📚 Você está em idade escolar";
    } else {
        observacao.textContent = "🎉 Você já pode aproveitar a aposentadoria!";
    }
    
    // Mostrar a div de resultado
    document.getElementById('resultado').style.display = 'block';
}

// Permitir enviar com Enter
document.getElementById('formulario').addEventListener('submit', function(event) {
    event.preventDefault();
    verificarDados();
});