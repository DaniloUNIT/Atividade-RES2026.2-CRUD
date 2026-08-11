
const API_URL = 'http://localhost:8080/usuarios';

const form = document.getElementById('usuario-form');
const inputId = document.getElementById('usuario-id');
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputCpf = document.getElementById('cpf');
const inputTelefone = document.getElementById('telefone');
const inputDataNascimento = document.getElementById('dataNascimento');

const formTitle = document.getElementById('form-title');
const btnCancelar = document.getElementById('btn-cancelar');
const tabelaBody = document.getElementById('tabela-usuarios-body');

document.addEventListener('DOMContentLoaded', () => {
    carregarUsuarios();

    form.addEventListener('submit', salvarUsuario);
    btnCancelar.addEventListener('click', limparFormulario);
});

async function carregarUsuarios() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao buscar usuários');

        const usuarios = await response.json();
        renderizarTabela(usuarios);
    } catch (error) {
        console.error(error);
        tabelaBody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:red;">Erro ao conectar com a API. Verifique se o Back-end está rodando.</td></tr>`;
    }
}

function renderizarTabela(usuarios) {
    tabelaBody.innerHTML = '';

    if (usuarios.length === 0) {
        tabelaBody.innerHTML = `<tr><td colspan="7" style="text-align:center;">Nenhum usuário cadastrado.</td></tr>`;
        return;
    }

    usuarios.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>${u.id}</td>
      <td>${u.nome}</td>
      <td>${u.email}</td>
      <td>${u.cpf}</td>
      <td>${u.telefone}</td>
      <td>${u.dataNascimento}</td>
      <td class="td-actions">
        <button class="btn btn-edit" onclick="carregarParaEdicao(${u.id})">Editar</button>
        <button class="btn btn-delete" onclick="confirmarExclusao(${u.id}, '${u.nome}')">Excluir</button>
      </td>
    `;
        tabelaBody.appendChild(tr);
    });
}

async function salvarUsuario(event) {
    event.preventDefault();

    if (!validarFormulario()) return;

    const id = inputId.value;
    const usuarioDados = {
        nome: inputNome.value.trim(),
        email: inputEmail.value.trim(),
        cpf: inputCpf.value.trim(),
        telefone: inputTelefone.value.trim(),
        dataNascimento: inputDataNascimento.value
    };

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        const response = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuarioDados)
        });

        if (response.ok) {
            alert(id ? 'Usuário atualizado com sucesso!' : 'Usuário cadastrado com sucesso!');
            limparFormulario();
            carregarUsuarios();
        } else {
            const errorData = await response.json();
            alert(`Erro na API: ${errorData.message || 'Verifique os dados enviados.'}`);
        }
    } catch (error) {
        console.error(error);
        alert('Erro de comunicação com o servidor.');
    }
}

async function carregarParaEdicao(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Usuário não encontrado');

        const usuario = await response.json();

        inputId.value = usuario.id;
        inputNome.value = usuario.nome;
        inputEmail.value = usuario.email;
        inputCpf.value = usuario.cpf;
        inputTelefone.value = usuario.telefone;
        inputDataNascimento.value = usuario.dataNascimento;

        formTitle.textContent = `Editar Usuário #${usuario.id}`;
        btnCancelar.classList.remove('hidden');
        limparErros();

        // Rola a página para o topo para facilitar a edição
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error(error);
        alert('Erro ao buscar dados do usuário para edição.');
    }
}


function confirmarExclusao(id, nome) {
    abrirModalExclusao(nome, async () => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                alert('Usuário excluído com sucesso!');
                carregarUsuarios(); 
            } else {
                alert('Erro ao excluir o usuário.');
            }
        } catch (error) {
            console.error(error);
            alert('Erro de comunicação com o servidor ao excluir.');
        }
    });
}

function limparFormulario() {
    form.reset();
    inputId.value = '';
    formTitle.textContent = 'Cadastrar Novo Usuário';
    btnCancelar.classList.add('hidden');
    limparErros();
}

function validarFormulario() {
    limparErros();
    let valido = true;

    if (!inputNome.value.trim()) {
        mostrarErro('err-nome', 'O nome é obrigatório.');
        valido = false;
    }

    if (!inputEmail.value.trim() || !inputEmail.value.includes('@')) {
        mostrarErro('err-email', 'Informe um e-mail válido.');
        valido = false;
    }

    if (!inputCpf.value.trim()) {
        mostrarErro('err-cpf', 'O CPF é obrigatório.');
        valido = false;
    }

    if (!inputTelefone.value.trim()) {
        mostrarErro('err-telefone', 'O telefone é obrigatório.');
        valido = false;
    }

    if (!inputDataNascimento.value) {
        mostrarErro('err-dataNascimento', 'A data de nascimento é obrigatória.');
        valido = false;
    }

    return valido;
}

function mostrarErro(elementId, mensagem) {
    document.getElementById(elementId).textContent = mensagem;
}

function limparErros() {
    const erros = document.querySelectorAll('.error-msg');
    erros.forEach(el => el.textContent = '');
}