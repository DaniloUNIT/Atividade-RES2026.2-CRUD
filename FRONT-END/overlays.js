
const modalOverlay = document.getElementById('modal-overlay');
const modalMensagem = document.getElementById('modal-mensagem');
const modalBtnCancelar = document.getElementById('modal-btn-cancelar');
const modalBtnConfirmar = document.getElementById('modal-btn-confirmar');

let acaoConfirmadaCallback = null;

function abrirModalExclusao(nomePessoa, onConfirmar) {
    modalMensagem.textContent = `Você tem certeza que quer excluir ${nomePessoa}?`;
    acaoConfirmadaCallback = onConfirmar;
    modalOverlay.classList.remove('hidden');
}

function fecharModalExclusao() {
    modalOverlay.classList.add('hidden');
    acaoConfirmadaCallback = null;
}

modalBtnCancelar.addEventListener('click', () => {
    fecharModalExclusao();
});

modalBtnConfirmar.addEventListener('click', () => {
    if (acaoConfirmadaCallback) {
        acaoConfirmadaCallback();
    }
    fecharModalExclusao();
});

modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
        fecharModalExclusao();
    }
});