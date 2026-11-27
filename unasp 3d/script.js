
const gradeProdutos = document.getElementById('gradeProdutos');
const inputBusca = document.getElementById('inputBusca');
const selectCategoria = document.getElementById('selectCategoria');
const mensagemErro = document.getElementById('mensagemErro');
const contadorResultados = document.getElementById('contadorResultados');

function renderizarProdutos(lista) {
    if (!gradeProdutos) return;
    gradeProdutos.innerHTML = '';
    
    if (lista.length === 0) {
        mensagemErro.style.display = 'block';
        contadorResultados.textContent = '0 resultados';
    } else {
        mensagemErro.style.display = 'none';
        contadorResultados.textContent = `${lista.length} resultado(s)`;
        lista.forEach(produto => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <span class="categoria">${produto.categoria}</span>
                <p class="descricao">${produto.descricao}</p>
                <p class="preco">R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            `;
            gradeProdutos.appendChild(card);
        });
    }
}

function aplicarFiltros() {
    const termo = inputBusca.value.toLowerCase();
    const categoria = selectCategoria.value;

    const filtrados = produtos.filter(p => {
        const bateNome = p.nome.toLowerCase().includes(termo);
        const bateCat = (categoria === "Todas" || p.categoria === categoria);
        return bateNome && bateCat;
    });
    renderizarProdutos(filtrados);
}

if (gradeProdutos) {
    inputBusca.addEventListener('input', aplicarFiltros);
    selectCategoria.addEventListener('change', aplicarFiltros);
    renderizarProdutos(produtos);
}

// Funcionalidade do Formulário
const formContato = document.getElementById('formContato');
const mensagemForm = document.getElementById('mensagemForm');

if (formContato) {
    formContato.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const assunto = document.getElementById('assunto').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        
        if (!nome || !email || !assunto || !mensagem) {
            mensagemForm.style.color = 'red';
            mensagemForm.textContent = 'Erro: Preencha todos os campos corretamente.';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            mensagemForm.style.color = 'red';
            mensagemForm.textContent = 'Erro: Digite um e-mail válido.';
            return;
        }

        mensagemForm.style.color = 'green';
        mensagemForm.textContent = 'Sucesso! Mensagem simulada enviada (nenhum dado foi realmente enviado).';
        formContato.reset();
    });
}
