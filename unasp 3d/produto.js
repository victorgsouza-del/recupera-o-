const produtos = [
    { id: 1, nome: "Vaso Geométrico", categoria: "Decoração", preco: 45.90, imagem: "suculenta em vaso geometrico.png", descricao: "Vaso moderno para suculentas." },
    { id: 2, nome: "Luminária Articulada", categoria: "Decoração", preco: 89.90, imagem: "", descricao: "Estrutura para luminária de mesa." },
    { id: 3, nome: "Mini Escultura Low Poly", categoria: "Decoração", preco: 35.00, imagem: "img/placeholder.jpg", descricao: "Escultura decorativa estilo low poly." },
    { id: 4, nome: "Porta-retrato", categoria: "Decoração", preco: 25.50, imagem: "imagem4.jpg", descricao: "Moldura leve e resistente." },
    { id: 5, nome: "Enfeite de Parede", categoria: "Decoração", preco: 40.00, imagem: "img/placeholder.jpg", descricao: "Arte geométrica para paredes." },
    // Educação
    { id: 6, nome: "Sólidos Geométricos", categoria: "Educação", preco: 55.00, imagem: "img/placeholder.jpg", descricao: "Kit com 5 peças matemáticas." },
    { id: 7, nome: "Modelo de Célula Animal", categoria: "Educação", preco: 75.00, imagem: "img/placeholder.jpg", descricao: "Célula didática com organelas." },
    { id: 8, nome: "Mapa em Relevo", categoria: "Educação", preco: 120.00, imagem: "img/placeholder.jpg", descricao: "Topografia do Brasil em 3D." },
    { id: 9, nome: "Sistema Solar", categoria: "Educação", preco: 95.00, imagem: "img/placeholder.jpg", descricao: "Planetas em escala para maquetes." },
    { id: 10, nome: "Modelo de DNA", categoria: "Educação", preco: 60.00, imagem: "img/placeholder.jpg", descricao: "Hélice dupla para biologia." },
    // Organização
    { id: 11, nome: "Porta-lápis", categoria: "Organização", preco: 24.90, imagem: "img/placeholder.jpg", descricao: "Organizador de mesa simples." },
    { id: 12, nome: "Organizador de Cabos", categoria: "Organização", preco: 15.00, imagem: "img/placeholder.jpg", descricao: "Presilhas para organizar fios." },
    { id: 13, nome: "Suporte para Livros", categoria: "Organização", preco: 35.90, imagem: "img/placeholder.jpg", descricao: "Apoio lateral para prateleiras." },
    { id: 14, nome: "Divisória de Gaveta", categoria: "Organização", preco: 45.00, imagem: "img/placeholder.jpg", descricao: "Módulos de encaixe para gavetas." },
    { id: 15, nome: "Porta-cartões", categoria: "Organização", preco: 18.50, imagem: "img/placeholder.jpg", descricao: "Expositor de cartões de visita." },
    // Acessórios
    { id: 16, nome: "Chaveiro Personalizado", categoria: "Acessórios", preco: 12.00, imagem: "img/placeholder.jpg", descricao: "Chaveiro com letras em alto relevo." },
    { id: 17, nome: "Suporte para Celular", categoria: "Acessórios", preco: 22.00, imagem: "img/placeholder.jpg", descricao: "Apoio de mesa universal." },
    { id: 18, nome: "Marcador de Página", categoria: "Acessórios", preco: 10.00, imagem: "img/placeholder.jpg", descricao: "Marcador fino e resistente." },
    { id: 19, nome: "Suporte para Fones", categoria: "Acessórios", preco: 38.00, imagem: "img/placeholder.jpg", descricao: "Gancho para headset." },
    { id: 20, nome: "Identificador de Mochila", categoria: "Acessórios", preco: 15.00, imagem: "img/placeholder.jpg", descricao: "Tag resistente para bagagem." },
    // Protótipos
    { id: 21, nome: "Engrenagem Demonstrativa", categoria: "Protótipos", preco: 28.00, imagem: "img/placeholder.jpg", descricao: "Peça mecânica funcional." },
    { id: 22, nome: "Mini Maquete Casa", categoria: "Protótipos", preco: 150.00, imagem: "img/placeholder.jpg", descricao: "Protótipo arquitetônico." },
    { id: 23, nome: "Caixa para Circuito", categoria: "Protótipos", preco: 32.00, imagem: "img/placeholder.jpg", descricao: "Case para Arduino ou Raspberry." },
    { id: 24, nome: "Suporte de Sensor", categoria: "Protótipos", preco: 20.00, imagem: "img/placeholder.jpg", descricao: "Encaixe ajustável para automação." },
    { id: 25, nome: "Junta de Teste", categoria: "Protótipos", preco: 18.00, imagem: "img/placeholder.jpg", descricao: "Peça para validar tolerâncias." }
];