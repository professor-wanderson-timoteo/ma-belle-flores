// Obter ID do produto da URL
const urlParams = new URLSearchParams(window.location.search);
const produtoId = parseInt(urlParams.get('id')) || 1;

// Função para encontrar produto pelo ID
function encontrarProduto(id) {
    return window.produtosData.find(produto => produto.id === id);
}

// Função para renderizar estrelas de avaliação
function renderizarEstrelas(avaliacao, container) {
    container.innerHTML = '';
    const estrelasCheias = Math.floor(avaliacao);
    const temMeiaEstrela = avaliacao % 1 !== 0;
    
    for (let i = 0; i < estrelasCheias; i++) {
        const estrela = document.createElement('i');
        estrela.className = 'fas fa-star';
        container.appendChild(estrela);
    }
    
    if (temMeiaEstrela) {
        const meiaEstrela = document.createElement('i');
        meiaEstrela.className = 'fas fa-star-half-alt';
        container.appendChild(meiaEstrela);
    }
    
    const estrelasVazias = 5 - Math.ceil(avaliacao);
    for (let i = 0; i < estrelasVazias; i++) {
        const estrela = document.createElement('i');
        estrela.className = 'far fa-star';
        container.appendChild(estrela);
    }
}

// Função para mostrar toast
function mostrarToast(mensagem, tipo = 'sucesso') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.textContent = mensagem;
    
    toastContainer.appendChild(toast);
    
    // Animação de entrada
    setTimeout(() => {
        toast.classList.add('mostrar');
    }, 100);
    
    // Remover toast após 3 segundos
    setTimeout(() => {
        toast.classList.remove('mostrar');
        setTimeout(() => {
            if (toast.parentNode) {
                toastContainer.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Função para carregar detalhes do produto
function carregarDetalhesProduto() {
    const produto = encontrarProduto(produtoId);
    
    if (!produto) {
        document.querySelector('.produto-detalhes-content').innerHTML = '<p>Produto não encontrado</p>';
        return;
    }
    
    // Atualizar elementos da página
    document.getElementById('imagem-principal').src = produto.imagemPrincipal;
    document.getElementById('imagem-principal').alt = produto.nome;
    document.getElementById('produto-nome').textContent = produto.nome;
    document.getElementById('produto-preco').textContent = `R$ ${produto.preco.toFixed(2)}`;
    document.getElementById('produto-descricao').textContent = produto.descricao;
    document.getElementById('num-avaliacoes').textContent = `(${produto.numAvaliacoes} avaliações)`;
    document.getElementById('estoque-info').textContent = `${produto.estoque} unidades em estoque`;
    
    // Renderizar estrelas
    renderizarEstrelas(produto.avaliacao, document.getElementById('estrelas-produto'));
    
    // Renderizar características
    const caracteristicasLista = document.getElementById('caracteristicas-lista');
    caracteristicasLista.innerHTML = '';
    produto.caracteristicas.forEach(caracteristica => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-check"></i> ${caracteristica}`;
        caracteristicasLista.appendChild(li);
    });
    
    // Renderizar miniaturas
    const miniaturasContainer = document.getElementById('miniaturas-container');
    miniaturasContainer.innerHTML = '';
    produto.imagens.forEach((imagem, index) => {
        const img = document.createElement('img');
        img.src = imagem;
        img.alt = `Imagem ${index + 1} de ${produto.nome}`;
        img.addEventListener('click', () => {
            document.getElementById('imagem-principal').src = imagem;
        });
        miniaturasContainer.appendChild(img);
    });
    
    // Configurar eventos dos botões
    document.getElementById('btn-adicionar-carrinho').addEventListener('click', () => {
        // Simular adição ao carrinho
        let carrinhoCount = parseInt(localStorage.getItem('carrinhoCount') || '0');
        carrinhoCount++;
        localStorage.setItem('carrinhoCount', carrinhoCount.toString());
        document.getElementById('carrinho-count').textContent = carrinhoCount;
        
        mostrarToast(`${produto.nome} adicionado ao carrinho!`, 'sucesso');
    });
    
    document.getElementById('btn-comprar').addEventListener('click', () => {
        mostrarToast(`Compra de ${produto.nome} realizada com sucesso!`, 'sucesso');
    });
}

// Função para carregar produtos relacionados
function carregarProdutosRelacionados() {
    const container = document.getElementById('produtos-relacionados');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Filtrar produtos da mesma categoria, exceto o produto atual
    const produtosRelacionados = window.produtosData
        .filter(produto => produto.id !== produtoId)
        .slice(0, 3); // Limitar a 3 produtos
    
    produtosRelacionados.forEach(produto => {
        const produtoCard = document.createElement('div');
        produtoCard.className = 'produto-card';
        
        // Criar o card de produto
        produtoCard.innerHTML = `
            <img src="${produto.imagemPrincipal}" alt="${produto.nome}">
            <div class="produto-info">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao.substring(0, 60)}...</p>
                <div class="produto-preco-avaliacao">
                    <div class="produto-preco">R$ ${produto.preco.toFixed(2)}</div>
                    <div class="produto-avaliacao-card" id="avaliacao-${produto.id}">
                        <!-- Estrelas serão inseridas aqui -->
                    </div>
                </div>
                <div class="produto-actions">
                    <button class="btn-favoritar" data-id="${produto.id}">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="btn-adicionar" data-id="${produto.id}">
                        Adicionar ao Carrinho
                    </button>
                </div>
                <a href="produto-detalhes.html?id=${produto.id}" class="btn-detalhes">
                    Ver Detalhes
                </a>
            </div>
        `;
        
        container.appendChild(produtoCard);
        
        // Renderizar estrelas de avaliação após inserir no DOM
        const avaliacaoContainer = document.getElementById(`avaliacao-${produto.id}`);
        renderizarEstrelas(produto.avaliacao, avaliacaoContainer);
        const spanAvaliacoes = document.createElement('span');
        spanAvaliacoes.textContent = `(${produto.numAvaliacoes})`;
        avaliacaoContainer.appendChild(spanAvaliacoes);
    });
    
    // Adicionar event listeners para os novos botões
    const novosBtnFavoritar = container.querySelectorAll('.btn-favoritar');
    const novosBtnAdicionar = container.querySelectorAll('.btn-adicionar');
    
    novosBtnFavoritar.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#e74c3c';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
            }
        });
    });
    
    novosBtnAdicionar.forEach(btn => {
        btn.addEventListener('click', function() {
            // Simular adição ao carrinho
            let carrinhoCount = parseInt(localStorage.getItem('carrinhoCount') || '0');
            carrinhoCount++;
            localStorage.setItem('carrinhoCount', carrinhoCount.toString());
            document.getElementById('carrinho-count').textContent = carrinhoCount;
            
            // Animação visual
            const originalText = this.textContent;
            this.textContent = 'Adicionado!';
            this.style.background = '#27ae60';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '#4a7c59';
            }, 2000);
            
            mostrarToast('Produto adicionado ao carrinho!', 'sucesso');
        });
    });
}

// Menu Hamburguer
document.addEventListener('DOMContentLoaded', function() {
    const hamburguer = document.getElementById('hamburguer');
    const menuMobile = document.getElementById('menu-mobile');
    const navLinksMobile = document.querySelectorAll('.nav-link-mobile');
    const overlay = document.getElementById('menu-overlay');
    
    if (hamburguer && menuMobile && overlay) {
        hamburguer.addEventListener('click', function() {
            hamburguer.classList.toggle('open');
            menuMobile.classList.toggle('active');
            overlay.classList.toggle('active');
            
            // Prevenir scroll quando o menu estiver aberto
            if (menuMobile.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Fechar menu ao clicar em um link
        navLinksMobile.forEach(link => {
            link.addEventListener('click', function() {
                hamburguer.classList.remove('open');
                menuMobile.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Fechar menu ao clicar no overlay
        overlay.addEventListener('click', function() {
            hamburguer.classList.remove('open');
            menuMobile.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        // Fechar menu ao redimensionar a tela
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992) {
                hamburguer.classList.remove('open');
                menuMobile.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Carregar contadores do localStorage
    const favoritosCount = localStorage.getItem('favoritosCount') || '0';
    const carrinhoCount = localStorage.getItem('carrinhoCount') || '0';
    const favoritosElement = document.getElementById('favoritos-count');
    const carrinhoElement = document.getElementById('carrinho-count');
    
    if (favoritosElement) favoritosElement.textContent = favoritosCount;
    if (carrinhoElement) carrinhoElement.textContent = carrinhoCount;
    
    carregarDetalhesProduto();
    carregarProdutosRelacionados();
});
