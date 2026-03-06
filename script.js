function buscarEndereco() {
    const cepInput = document.getElementById('cep').value;
    const cep = cepInput.replace(/\D/g, ''); // Remove tudo que não for número
    const resultadoDiv = document.getElementById('resultado');
    const erroP = document.getElementById('erro');

    // Limpa resultados anteriores
    resultadoDiv.style.display = 'none';
    erroP.textContent = '';

    if (cep.length !== 8) {
        erroP.textContent = 'CEP inválido! Deve conter exatamente 8 dígitos.';
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                erroP.textContent = 'CEP não encontrado. Verifique o número.';
                return;
            }

            resultadoDiv.innerHTML = `
                <p><strong>CEP:</strong> ${data.cep}</p>
                <p><strong>Logradouro:</strong> ${data.logradouro || '—'}</p>
                <p><strong>Bairro:</strong> ${data.bairro || '—'}</p>
                <p><strong>Cidade:</strong> ${data.localidade || '—'}</p>
                <p><strong>Estado:</strong> ${data.uf || '—'}</p>
            `;
            
            resultadoDiv.style.display = 'block';
        })
        .catch(error => {
            erroP.textContent = 'Erro ao consultar o CEP. Tente novamente mais tarde.';
            console.error('Erro:', error);
        });
}