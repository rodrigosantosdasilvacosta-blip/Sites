// Implementação de API cep 

async function buscarEndereco(cep) {

    try {

        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        const dados = await response.json();

        if (dados.erro) {
            // Se o CEP for inválido/inexistente, avisa no alert a pessoa.
            alert("CEP não encontrado");
        } else {
            // Se o CEP for válido, o código entra aqui e começa a preencher a tela:
            document.getElementById('rua').value = dados.logradouro;

            document.getElementById('bairro').value = dados.bairro;

            document.getElementById('cidade').value = dados.localidade;
            
            document.getElementById('estado').value = dados.uf;
        }
        
    }
    catch (error) {
        console.error("Erro ao buscar CEP:", error);
    }
}

// Função Salvar 

const campos = [
{ id: "nome",     obrigatorio: true,  erro: "Nome é obrigatório." },
{ id: "nascimento",   obrigatorio: true,  erro: "A data de nascimento é obrigatório."},
{ id: "sexo",     obrigatorio: true,  erro: "Sexo é obrigatório."},
{ id: "estadoCivil",     obrigatorio: true,  erro: "Estado civil é obrigatório."},
{ id: "cpf",     obrigatorio: true,  erro: "O Cpf é obrigatório."},
{ id: "rg",     obrigatorio: true,  erro: "O RG é obrigatório."},
{ id: "celular",     obrigatorio: true,  erro: "Telefone celular é obrigatório."},
{ id: "fixo", obrigatorio: false, erro: ""                        },
{ id: "email",    obrigatorio: true,  erro: "E-mail é obrigatório."},
{ id: "cep",     obrigatorio: true,  erro: "Cep é obrigatório." },
{ id: "estado",     obrigatorio: true,  erro: "Estado é obrigatório." },
{ id: "cidade",     obrigatorio: true,  erro: "Cidade é obrigatório." },
{ id: "bairro",     obrigatorio: true,  erro: "Bairro é obrigatório." },
{ id: "rua",     obrigatorio: true,  erro: "Rua é obrigatório." },
{ id: "numero",     obrigatorio: true,  erro: "Número da residência é obrigatório." },
{ id: "sus",     obrigatorio: false,  erro: "" },
{ id: "convenio",     obrigatorio: true,  erro: "Convênio médico é obrigatório." },
{ id: "nConvenio",     obrigatorio: true,  erro: "O número do convênio médico é obrigatório." },
{ id: "medico",     obrigatorio: true,  erro: "Médico responsável é obrigatório." },
{ id: "observacoes", obrigatorio: true,  erro: "Observações médicas é obrigatória."},
{ id: "arquivo",     obrigatorio: true,  erro: "Arquivo é obrigatório." },
];
function Salvar() {
let valido = true;

campos.forEach(function(campo) {
    const valor = document.getElementById(campo.id).value;

    if (campo.obrigatorio && !valor) {
    alert(campo.erro);
    valido = false;
    }
});

if (valido) {
    alert("Dados salvos com sucesso!");
}
}