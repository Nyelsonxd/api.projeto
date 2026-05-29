// Variáveis Globais
let alunoAtual = null;
let modalAluno = null;
let modalConfirmacao = null;

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    modalAluno = new bootstrap.Modal(document.getElementById('modal-aluno'));
    modalConfirmacao = new bootstrap.Modal(document.getElementById('modal-confirmacao'));
    carregarAlunos();
});

// Função para exibir alertas
function exibirAlerta(mensagem, tipo = 'success') {
    const container = document.getElementById('alert-container');
    const alertId = 'alert-' + Date.now();
    
    const alertHTML = `
        <div id="${alertId}" class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            ${mensagem}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', alertHTML);
    
    // Auto remover o alerta após 5 segundos
    setTimeout(() => {
        const alerta = document.getElementById(alertId);
        if (alerta) {
            alerta.remove();
        }
    }, 5000);
}

// Carregar lista de alunos
async function carregarAlunos() {
    try {
        const response = await fetch('/alunos');
        const data = await response.json();
        
        const tabela = document.getElementById('tabela-alunos');
        const mensagemVazia = document.getElementById('mensagem-vazia');
        
        if (data.total === 0) {
            tabela.innerHTML = '';
            mensagemVazia.style.display = 'block';
        } else {
            mensagemVazia.style.display = 'none';
            renderizarTabela(data.alunos);
        }
    } catch (erro) {
        exibirAlerta('Erro ao carregar alunos: ' + erro.message, 'error');
    }
}

// Renderizar tabela com alunos
function renderizarTabela(alunos) {
    const tabela = document.getElementById('tabela-alunos');
    
    if (alunos.length === 0) {
        tabela.innerHTML = '';
        document.getElementById('mensagem-vazia').style.display = 'block';
        return;
    }
    
    tabela.innerHTML = alunos.map(aluno => `
        <tr>
            <td><strong>${aluno.matricula}</strong></td>
            <td>${aluno.nome}</td>
            <td>${aluno.curso}</td>
            <td>
                <span class="badge bg-info">${aluno.turno}</span>
            </td>
            <td class="text-center">
                <div class="btn-group-sm">
                    <button class="btn-edit" onclick="abrirFormularioEdicao('${aluno.matricula}')" title="Editar">
                        ✏️ Editar
                    </button>
                    <button class="btn-delete" onclick="abrirConfirmacaoDelecao('${aluno.matricula}', '${aluno.nome}')" title="Deletar">
                        🗑️ Deletar
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Abrir formulário para novo aluno
function abrirFormularioNovo() {
    alunoAtual = null;
    document.getElementById('formulario-aluno').reset();
    document.getElementById('formulario-aluno').classList.remove('was-validated');
    document.getElementById('modal-titulo').textContent = 'Novo Aluno';
    document.getElementById('matricula').disabled = false;
    
    modalAluno.show();
}

// Abrir formulário para editar aluno
async function abrirFormularioEdicao(matricula) {
    try {
        const response = await fetch(`/alunos/${matricula}`);
        
        if (!response.ok) {
            exibirAlerta('Aluno não encontrado', 'error');
            return;
        }
        
        const aluno = await response.json();
        alunoAtual = aluno;
        
        // Preencher formulário
        document.getElementById('nome').value = aluno.nome;
        document.getElementById('matricula').value = aluno.matricula;
        document.getElementById('curso').value = aluno.curso;
        document.getElementById('turno').value = aluno.turno;
        
        document.getElementById('matricula').disabled = true;
        document.getElementById('modal-titulo').textContent = 'Editar Aluno';
        document.getElementById('formulario-aluno').classList.remove('was-validated');
        
        modalAluno.show();
    } catch (erro) {
        exibirAlerta('Erro ao carregar dados do aluno: ' + erro.message, 'error');
    }
}

// Salvar aluno (criar ou atualizar)
async function salvarAluno() {
    const form = document.getElementById('formulario-aluno');
    
    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
    }
    
    const dados = {
        nome: document.getElementById('nome').value.trim(),
        matricula: document.getElementById('matricula').value.trim(),
        curso: document.getElementById('curso').value.trim(),
        turno: document.getElementById('turno').value
    };
    
    try {
        let response;
        
        if (alunoAtual === null) {
            // Criar novo aluno
            response = await fetch('/alunos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            });
        } else {
            // Atualizar aluno existente
            response = await fetch(`/alunos/${alunoAtual.matricula}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dados)
            });
        }
        
        if (!response.ok) {
            const erro = await response.json();
            exibirAlerta('Erro: ' + (erro.detail || 'Erro ao salvar aluno'), 'error');
            return;
        }
        
        const mensagem = alunoAtual === null ? 'Aluno cadastrado com sucesso!' : 'Aluno atualizado com sucesso!';
        exibirAlerta(mensagem, 'success');
        
        modalAluno.hide();
        form.reset();
        alunoAtual = null;
        
        // Recarregar tabela
        await carregarAlunos();
        
    } catch (erro) {
        exibirAlerta('Erro ao salvar aluno: ' + erro.message, 'error');
    }
}

// Abrir modal de confirmação para deletar
function abrirConfirmacaoDelecao(matricula, nome) {
    document.getElementById('nome-aluno-confirmacao').textContent = nome;
    alunoAtual = { matricula, nome };
    modalConfirmacao.show();
}

// Confirmar e deletar aluno
async function confirmarDelecao() {
    try {
        const response = await fetch(`/alunos/${alunoAtual.matricula}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const erro = await response.json();
            exibirAlerta('Erro: ' + (erro.detail || 'Erro ao remover aluno'), 'error');
            return;
        }
        
        exibirAlerta(`Aluno "${alunoAtual.nome}" removido com sucesso!`, 'success');
        
        modalConfirmacao.hide();
        alunoAtual = null;
        
        // Recarregar tabela
        await carregarAlunos();
        
    } catch (erro) {
        exibirAlerta('Erro ao remover aluno: ' + erro.message, 'error');
    }
}

// Filtrar alunos por nome
async function filtrarAlunos() {
    const nome = document.getElementById('filtro-nome').value.trim();
    
    if (!nome) {
        exibirAlerta('Digite um nome para pesquisar', 'warning');
        return;
    }
    
    try {
        const response = await fetch(`/alunos?nome=${encodeURIComponent(nome)}`);
        const data = await response.json();
        
        if (data.total === 0) {
            document.getElementById('tabela-alunos').innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted py-4">
                        Nenhum aluno encontrado com o nome "${nome}"
                    </td>
                </tr>
            `;
        } else {
            renderizarTabela(data.alunos);
        }
    } catch (erro) {
        exibirAlerta('Erro ao filtrar alunos: ' + erro.message, 'error');
    }
}

// Limpar filtros e recarregar todos os alunos
async function limparFiltros() {
    document.getElementById('filtro-nome').value = '';
    await carregarAlunos();
    exibirAlerta('Filtros limpos', 'info');
}

// Permitir Enter no campo de pesquisa
document.addEventListener('DOMContentLoaded', function() {
    const filtroNome = document.getElementById('filtro-nome');
    if (filtroNome) {
        filtroNome.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                filtrarAlunos();
            }
        });
    }
});
