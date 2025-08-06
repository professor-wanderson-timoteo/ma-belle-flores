
// Mock
const produtosData = [
    {
        id: 1,
        nome: "Buquê Romântico",
        descricao: "Arranjo encantador com rosas vermelhas e brancas, perfeito para expressar amor e carinho. Ideal para aniversários, datas comemorativas ou surpreender alguém especial.",
        preco: 129.90,
        categoria: "Buquês",
        imagens: [
            "src/img/buque-romantico1.webp",
            "src/img/buque-romantico2.webp",
            "src/img/buque-romantico3.webp"
        ],
        imagemPrincipal: "src/img/buque-romantico1.webp",
        caracteristicas: [
            "12 rosas vermelhas",
            "6 rosas brancas",
            "Folhagem verde",
            "Embalagem elegante"
        ],
        estoque: 15,
        avaliacao: 4.8,
        numAvaliacoes: 24
    },
    {
        id: 2,
        nome: "Arranjo Elegante",
        descricao: "Composição sofisticada com lírios e orquídeas, ideal para ambientes corporativos ou eventos especiais. Transmite elegância e requinte.",
        preco: 189.90,
        categoria: "Arranjos",
        imagens: [
            "src/img/arranjo-elegante1.webp",
            "src/img/arranjo-elegante2.webp",
            "src/img/arranjo-elegante3.webp"
        ],
        imagemPrincipal: "src/img/arranjo-elegante1.webp",
        caracteristicas: [
            "6 lírios brancos",
            "3 orquídeas",
            "Folhagem exótica",
            "Vaso de cerâmica"
        ],
        estoque: 8,
        avaliacao: 4.9,
        numAvaliacoes: 18
    },
    {
        id: 3,
        nome: "Buquê Vibrante",
        descricao: "Combinação de cores intensas para expressar sentimentos fortes. Perfeito para alegrar o dia de alguém especial com energia e vitalidade.",
        preco: 99.90,
        categoria: "Buquês",
        imagens: [
            "src/img/buque-vibrante1.webp",
            "src/img/buque-vibrante2.webp",
            "src/img/buque-vibrante3.webp"
        ],
        imagemPrincipal: "src/img/buque-vibrante1.webp",
        caracteristicas: [
            "Girassóis",
            "Rosas amarelas",
            "Veronica roxa",
            "Embalagem colorida"
        ],
        estoque: 22,
        avaliacao: 4.7,
        numAvaliacoes: 31
    },
    {
        id: 4,
        nome: "Arranjo Minimalista",
        descricao: "Design clean e sofisticado com flores selecionadas. Ideal para ambientes modernos que valorizam a simplicidade e a elegância.",
        preco: 159.90,
        categoria: "Arranjos",
        imagens: [
            "src/img/arranjo-minimalista1.webp",
            "src/img/arranjo-minimalista2.webp",
            "src/img/arranjo-minimalista3.webp"
        ],
        imagemPrincipal: "src/img/arranjo-minimalista1.webp",
        caracteristicas: [
            "Ramos de eucalipto",
            "Flores brancas",
            "Vaso de vidro",
            "Design assimétrico"
        ],
        estoque: 12,
        avaliacao: 4.6,
        numAvaliacoes: 15
    },
    {
        id: 5,
        nome: "Buquê Primavera",
        descricao: "Arranjo vibrante com flores da estação primaveral. Perfeito para celebrar renovação e novos começos.",
        preco: 119.90,
        categoria: "Buquês",
        imagens: [
            "src/img/buque-primavera1.webp",
            "src/img/buque-primavera2.webp",
            "src/img/buque-primavera3.webp"
        ],
        imagemPrincipal: "src/img/buque-primavera1.webp",
        caracteristicas: [
            "Tulipas coloridas",
            "Margaridas brancas",
            "Ranúnculos",
            "Embalagem pastel"
        ],
        estoque: 18,
        avaliacao: 4.8,
        numAvaliacoes: 27
    },
    {
        id: 6,
        nome: "Arranjo Tropical",
        descricao: "Composição exuberante com flores tropicais que trazem a energia do verão para qualquer ambiente.",
        preco: 229.90,
        categoria: "Arranjos",
        imagens: [
            "src/img/arranjo-tropical1.webp",
            "src/img/arranjo-tropical2.webp",
            "src/img/arranjo-tropical3.webp"
        ],
        imagemPrincipal: "src/img/arranjo-tropical1.webp",
        caracteristicas: [
            "Hibiscos vermelhos",
            "Orquídeas brancas",
            "Folhagem tropical",
            "Vaso de bambu"
        ],
        estoque: 10,
        avaliacao: 4.9,
        numAvaliacoes: 22
    }
];

const depoimentosData = [
    {
        id: 1,
        nome: "Mariana Silva",
        cargo: "Cliente desde 2020",
        texto: "O buquê de aniversário foi perfeito! As flores estavam fresquíssimas e o arranjo superou minhas expectativas. A entrega foi pontual e o atendimento impecável.",
        avatar: "src/img/avatar1.webp",
        avaliacao: 5
    },
    {
        id: 2,
        nome: "Carlos Oliveira",
        cargo: "Evento corporativo",
        texto: "Serviço impecável para o meu casamento. Cada detalhe foi cuidadosamente pensado. Recomendo demais! A equipe foi extremamente profissional e atenciosa.",
        avatar: "src/img/avatar3.webp",
        avaliacao: 5
    },
    {
        id: 3,
        nome: "Fernanda Costa",
        cargo: "Cliente VIP",
        texto: "Compro flores aqui há mais de 3 anos. A qualidade é sempre excelente e o atendimento é personalizado. Minhas flores sempre chegam frescas e lindas!",
        avatar: "src/img/avatar2.webp",
        avaliacao: 5
    }
];

const userData = {
    nome: "Usuário",
    avatar: "src/img/avatar4.webp"
};

window.produtosData = produtosData;
window.depoimentosData = depoimentosData;
window.userData = userData;
