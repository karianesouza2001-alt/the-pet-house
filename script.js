
/* =================================
   THE PET HOUSE - JAVASCRIPT
   Projeto: Fase 2
================================= */

// Exibe a data atual no site
function mostrarData() {
    const elementoData = document.getElementById("data-atual");

    if (elementoData) {
        const hoje = new Date();

        elementoData.textContent = hoje.toLocaleDateString("pt-BR");
    }
}

// Define a data mínima para agendamentos
function configurarDataMinima() {
    const campoData = document.getElementById("data-agendamento");

    if (campoData) {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, "0");
        const dia = String(hoje.getDate()).padStart(2, "0");

        campoData.min = `${ano}-${mes}-${dia}`;
    }
}

// Mostra ou esconde o endereço conforme a modalidade escolhida
function configurarModalidade() {
    const modalidades = document.getElementsByName("modalidade");
    const campoEndereco = document.getElementById("campo-endereco");

    if (!modalidades.length || !campoEndereco) {
        return;
    }

    function atualizarEndereco() {
        let teleBuscaSelecionada = false;

        modalidades.forEach(function (opcao) {
            if (opcao.checked && opcao.value === "tele-busca") {
                teleBuscaSelecionada = true;
            }
        });

        campoEndereco.style.display = teleBuscaSelecionada ? "block" : "none";

        const endereco = document.getElementById("endereco");

        if (endereco) {
            endereco.required = teleBuscaSelecionada;
        }
    }

    modalidades.forEach(function (opcao) {
        opcao.addEventListener("change", atualizarEndereco);
    });

    atualizarEndereco();
}

// Confirma o envio do formulário de agendamento
function configurarFormulario() {
    const formulario = document.getElementById("form-agendamento");
    const mensagem = document.getElementById("mensagem-confirmacao");

    if (!formulario || !mensagem) {
        return;
    }

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        mensagem.textContent =
            "Agendamento preenchido com sucesso! Seus dados foram conferidos.";

        mensagem.style.display = "block";

        formulario.reset();
        configurarModalidade();
        configurarDataMinima();
    });
}

// Executa as funções quando a página carregar
document.addEventListener("DOMContentLoaded", function () {
    mostrarData();
    configurarDataMinima();
    configurarModalidade();
    configurarFormulario();
});
