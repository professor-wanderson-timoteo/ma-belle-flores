// Contadores de favoritos e carrinho
let favoritosCount = parseInt(localStorage.getItem('favoritosCount')) || 0;
let carrinhoCount = parseInt(localStorage.getItem('carrinhoCount')) || 0;

// Elementos do DOM
const favoritosElement = document.getElementById('favoritos-count');
const carrinhoElement = document.getElementById('carrinho-count');
const btnFavoritar = document.querySelectorAll('.btn-favoritar');
const btnAdicionar = document.querySelectorAll('.btn-adicionar');
const navLinks = document.querySelectorAll('.nav-link');

// Função para atualizar contadores
function atualizarContadores() {
    if (favoritosElement) favoritosElement.textContent = favoritosCount;
    if (carrinhoElement) carrinhoElement.textContent = carrinhoCount;
    localStorage.setItem('favoritosCount', favoritosCount.toString());
    localStorage.setItem('carrinhoCount', carrinhoCount.toString());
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

// Event listeners para botões de favoritar
btnFavoritar.forEach(btn => {
    btn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#e74c3c';
            favoritosCount++;
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            icon.style.color = '';
            favoritosCount--;
        }
        atualizarContadores();
    });
});

// Event listeners para botões de adicionar ao carrinho
btnAdicionar.forEach(btn => {
    btn.addEventListener('click', function() {
        carrinhoCount++;
        atualizarContadores();
        
        // Animação visual
        this.textContent = 'Adicionado!';
        this.style.background = '#27ae60';
        
        setTimeout(() => {
            this.textContent = 'Adicionar ao Carrinho';
            this.style.background = '#4a7c59';
        }, 2000);
        
        mostrarToast('Produto adicionado ao carrinho!', 'sucesso');
    });
});

// Navegação suave
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Atualizar classe ativa
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Observador de interseção para atualizar navegação ativa
const sections = document.querySelectorAll('section');
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.3
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Formulário de contato
const contatoForm = document.querySelector('.contato-form');
if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        mostrarToast('Mensagem enviada com sucesso! Em breve entraremos em contato.', 'sucesso');
        this.reset();
    });
}

// Formulário de newsletter
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value;
        mostrarToast(`Obrigado por se inscrever com o e-mail: ${email}`, 'sucesso');
        this.reset();
    });
}

// Inicializar contadores
atualizarContadores();

// Efeito de scroll para header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    }
});

// Adicionar botões de detalhes aos produtos
document.addEventListener('DOMContentLoaded', function() {
    const produtosGrid = document.querySelector('.produtos-grid');
    if (produtosGrid) {
        // Adicionar botão de detalhes a cada produto
        const produtoCards = produtosGrid.querySelectorAll('.produto-card');
        produtoCards.forEach((card, index) => {
            const actionsDiv = card.querySelector('.produto-actions');
            if (actionsDiv) {
                const detalhesBtn = document.createElement('a');
                detalhesBtn.href = `produto-detalhes.html?id=${index + 1}`;
                detalhesBtn.className = 'btn-detalhes';
                detalhesBtn.textContent = 'Ver Detalhes';
                actionsDiv.appendChild(detalhesBtn);
            }
        });
    }
    
    // Menu Hamburguer
    const hamburguer = document.getElementById('hamburguer');
    const menuMobile = document.getElementById('menu-mobile');
    const navLinksMobile = document.querySelectorAll('.nav-link-mobile');
    const overlay = document.getElementById('menu-overlay');
    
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
});
