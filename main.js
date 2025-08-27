function adicionarContato() {
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    if (nome === "" || telefone === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const tabela = document.getElementById("tabelaContatos").getElementsByTagName("tbody")[0];
    const novaLinha = tabela.insertRow();

    const celulaNome = novaLinha.insertCell(0);
    const celulaTelefone = novaLinha.insertCell(1);
    const celulaAcoes = novaLinha.insertCell(2);

    celulaNome.textContent = nome;
    celulaTelefone.textContent = telefone;

      // cria botão excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "btn-excluir";
    btnExcluir.onclick = function() {
    tabela.deleteRow(novaLinha.rowIndex - 1); 
    // "-1" porque rowIndex conta também o cabeçalho
    };

    celulaAcoes.appendChild(btnExcluir);

      // limpa os inputs
    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    }