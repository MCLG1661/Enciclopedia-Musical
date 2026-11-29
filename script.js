let dados = [];
const secaoResultados = document.querySelector('#resultados-busca');
const campoBusca = document.getElementById('campo-busca');

async function carregarDados() {
    try {
        const resposta = await fetch('data.json');
        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        dados = await resposta.json();
    } catch (error) {
        console.error('Erro ao carregar os dados:', error);
        secaoResultados.textContent = 'Não foi possível carregar os dados. Tente novamente mais tarde.';
    }
}

function iniciarBusca() {
    const termo = campoBusca.value.trim().toLowerCase();

    if (!termo) {
        secaoResultados.replaceChildren();
        return;
    }

    const buscaDecada = /^(?:anos\s+|d[eé]cada de\s+)(\d{2}|\d{4})$/.exec(termo);
    const resultados = dados.filter(item => {
        const decada = String(item.decada ?? '');
        if (buscaDecada && decada === buscaDecada[1]) {
            return true;
        }

        const campos = [
            item.nome, item.tipo, item.descricao, item.ano,
            item.genero, decada, ...(item.relacionados || [])
        ];
        return campos.some(valor => String(valor ?? '').toLowerCase().includes(termo));
    });

    exibirResultados(resultados);
}

function adicionarDetalhe(card, rotulo, valor) {
    const linha = document.createElement('p');
    const titulo = document.createElement('strong');
    titulo.textContent = rotulo;
    linha.append(titulo, ` ${valor}`);
    card.append(linha);
}

function exibirResultados(resultados) {
    if (resultados.length === 0) {
        const mensagem = document.createElement('p');
        mensagem.textContent = 'Nenhum resultado encontrado.';
        secaoResultados.replaceChildren(mensagem);
        return;
    }

    const cards = resultados.map(item => {
        const card = document.createElement('article');
        card.className = 'card';

        const nome = document.createElement('h2');
        nome.textContent = item.nome;
        card.append(nome);

        adicionarDetalhe(card, 'Tipo:', item.tipo || 'N/A');
        adicionarDetalhe(card, 'Gênero:', item.genero || 'N/A');
        adicionarDetalhe(card, 'Década:', item.decada || 'N/A');
        if (item.nome_real) {
            adicionarDetalhe(card, 'Nome Real:', item.nome_real);
        }

        const descricao = document.createElement('p');
        descricao.textContent = item.descricao || '';
        card.append(descricao);

        if (item.relacionados?.length) {
            adicionarDetalhe(card, 'Relacionados:', item.relacionados.join(', '));
        }

        if (item.link) {
            const link = document.createElement('a');
            link.href = item.link;
            if (link.protocol === 'https:' || link.protocol === 'http:') {
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.className = 'saiba-mais';
                link.textContent = 'Saiba Mais';
                card.append(link);
            }
        }
        return card;
    });

    secaoResultados.replaceChildren(...cards);
}

document.getElementById('caixa-busca').addEventListener('submit', event => {
    event.preventDefault();
    iniciarBusca();
});

document.getElementById('botao-limpar').addEventListener('click', () => {
    campoBusca.value = '';
    secaoResultados.replaceChildren();
});

carregarDados();
