// Implementação de API cep 

// A palavra 'async' indica que esta função é assíncrona, ou seja, ela realiza tarefas 
// que levam tempo para terminar (como buscar dados na internet) sem travar o navegador.
async function buscarEndereco(cep) {
    
    // O bloco 'try' (tentar) serve para executar o código que pode gerar algum erro 
    // inesperado (como a internet do usuário cair no meio da requisição).
    try {
        
        // O 'fetch' faz um pedido (requisição) para a API do ViaCEP enviando o CEP recebido.
        // O 'await' faz o JavaScript esperar a resposta do site antes de ir para a próxima linha.
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        
        // Pega a resposta bruta do site e a transforma em um objeto JSON (formato que o JavaScript entende).
        // Também usa 'await' porque essa conversão de dados demora um milissegundo para acontecer.
        const dados = await response.json();
        
        // A API do ViaCEP não quebra se o CEP não existir; ela apenas retorna uma propriedade 'erro: true'.
        // Aqui checamos se essa propriedade existe nos dados recebidos.
        if (dados.erro) {
            // Se o CEP for inválido/inexistente, avisa no alert a pessoa.
            alert("CEP não encontrado");
        } else {
            // Se o CEP for válido, o código entra aqui e começa a preencher a tela:
            
            // Procura o campo HTML com id 'rua' e coloca o nome da rua/avenida nele
            document.getElementById('rua').value = dados.logradouro;
            
            // Procura o campo com id 'bairro' e preenche com o bairro recebido
            document.getElementById('bairro').value = dados.bairro;
            
            // Procura o campo com id 'cidade' e preenche com a cidade (localidade) recebida
            document.getElementById('cidade').value = dados.localidade;
            
            // Procura o campo com id 'estado' e preenche com a sigla do estado (UF) recebida
            document.getElementById('estado').value = dados.uf;
        }
        
    } // O bloco 'catch' só é executado se algo der muito errado no 'try' (ex: o site ViaCEP ficar fora do ar).
    catch (error) {
        // Mostra o erro exato que aconteceu no console para ajudar o programador a descobrir o problema.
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
    const valor = document.getElementById(campo.id).value.trim();

    if (campo.obrigatorio && !valor) {
    alert(campo.erro);
    valido = false;
    }
});

if (valido) {
    alert("Dados salvos com sucesso!");
}
}