// =====================================================
//  CONFIGURAÇÃO DA LOJA — edite só este arquivo
// =====================================================
const LOJA = {
  nome: "Frigorífico GR",
  slogan: "Carnes selecionadas com preço de atacado.",
  desde: "2010",
  // Número do WhatsApp com DDI + DDD, só números (ex: 5511999999999)
  whatsapp: "556232531135",
  instagram: "https://www.instagram.com/frigorificogr",
  cidade: "Goiânia",
  taxaEntrega: 0, // 0 = usa o texto abaixo
  textoEntrega: "grátis para toda Goiânia (consulte condições)",
  pagamentos: ["Pix", "Dinheiro", "Cartão (na entrega)"],

  // Informações da loja (seção "Sobre o açougue")
  sobre: "Carnes selecionadas, produtos de qualidade e preço de atacado para o seu dia a dia e churrasco!",
  tambemTemos: "Farinha, sal de parrilha, queijo coalho, provolone, temperos, torresmo, carvão e muito mais!",
  diferenciais: ["Embalamos a vácuo sem custo adicional", "Estacionamento próprio", "Entregas via Uber Moto"],
  endereco: "Av. T-9, Qd 521 Lt 07/08, nº 2116 – Jardim América, Goiânia - GO, 74255-220",
  telefone: "(62) 3253-1135",
  celular: "(62) 99395-3635",
  // dias: 0 = domingo, 1 = segunda ... 6 = sábado (horário de Goiânia)
  horarios: [
    { texto: "Segunda a sábado", dias: [1, 2, 3, 4, 5, 6], abre: "07:00", fecha: "19:00" },
    { texto: "Domingo", dias: [0], abre: "08:00", fecha: "13:00" },
  ],
};

// Categorias exibidas nos botões do topo
const CATEGORIAS = [
  { id: "kits", nome: "Kits", icone: "🎁", chamada: "Ofertas" }, // chamada: etiqueta de destaque no balão
  { id: "bovinos", nome: "Bovinos", icone: "🥩" },
  { id: "suinos", nome: "Suínos", icone: "🐖" },
  { id: "aves", nome: "Aves", icone: "🍗" },
  { id: "churrasco", nome: "Churrasco", icone: "🔥" },
  { id: "outros", nome: "Outros", icone: "🧂" },
];

// Produtos
//  unidade: "kg" (cliente escolhe o peso ou digita os gramas) ou "un" (unidade/pacote)
//  imagem: caminho da foto, ex: "img/picanha.jpg" (deixe "" para usar o ícone)
//  destaque: true aparece em "Mais vendidos"
//  credito: autor e licença da foto (aparece no rodapé). Apague se a foto for sua.
const PRODUTOS = [
  { id: 1, nome: "Picanha", categoria: "bovinos", preco: 79.9, unidade: "kg", imagem: "img/picanha.jpg", destaque: true, descricao: "Capa de gordura uniforme, ideal para churrasco.", credito: "Sepato, CC BY 3.0" },
  { id: 2, nome: "Alcatra", categoria: "bovinos", preco: 44.9, unidade: "kg", imagem: "", destaque: true, descricao: "Macia e versátil: bife, assado ou churrasco." },
  { id: 3, nome: "Contra-filé", categoria: "bovinos", preco: 49.9, unidade: "kg", imagem: "img/contra-file.jpg", destaque: false, descricao: "Sabor marcante, ótimo na chapa.", credito: "Oliver Hallmann, CC BY 2.0" },
  { id: 4, nome: "Fraldinha", categoria: "bovinos", preco: 42.9, unidade: "kg", imagem: "img/fraldinha.jpg", destaque: false, descricao: "Suculenta e cheia de sabor.", credito: "Wikimedia Commons, CC BY-SA 3.0" },
  { id: 5, nome: "Costela Bovina", categoria: "bovinos", preco: 26.9, unidade: "kg", imagem: "img/costela-bovina.jpg", destaque: true, descricao: "Perfeita para fogo de chão ou panela de pressão.", credito: "Stylledogheto, CC0" },
  { id: 6, nome: "Carne Moída (Patinho)", categoria: "bovinos", preco: 36.9, unidade: "kg", imagem: "img/carne-moida.jpg", destaque: false, descricao: "Moída na hora, baixo teor de gordura.", credito: "USDA, domínio público" },
  { id: 7, nome: "Pernil Suíno", categoria: "suinos", preco: 22.9, unidade: "kg", imagem: "", destaque: false, descricao: "Ótimo assado, com ou sem osso." },
  { id: 8, nome: "Costelinha Suína", categoria: "suinos", preco: 27.9, unidade: "kg", imagem: "", destaque: true, descricao: "Para churrasco ou barbecue." },
  { id: 9, nome: "Linguiça Toscana", categoria: "churrasco", preco: 24.9, unidade: "kg", imagem: "img/linguica-toscana.jpg", destaque: true, descricao: "Tempero da casa.", credito: "Enzian44, CC BY 3.0" },
  { id: 10, nome: "Coxinha da Asa", categoria: "aves", preco: 21.9, unidade: "kg", imagem: "img/coxinha-da-asa.jpg", destaque: false, descricao: "Temperada ou natural.", credito: "Isma Morocco, CC BY-SA 4.0" },
  { id: 11, nome: "Filé de Peito", categoria: "aves", preco: 23.9, unidade: "kg", imagem: "", destaque: false, descricao: "Sem pele e sem osso." },
  { id: 13, nome: "Carvão 5kg", categoria: "outros", preco: 29.9, unidade: "un", imagem: "img/carvao.jpg", destaque: false, descricao: "Saco de 5 kg.", credito: "Wikimedia Commons, Attribution" },
  { id: 14, nome: "Sal Grosso 1kg", categoria: "outros", preco: 6.9, unidade: "un", imagem: "", destaque: false, descricao: "Pacote de 1 kg." },
];

// Kits (catálogo do Instagram)
//  itens: comece cada item pelo peso/quantidade, ex: "600g Costela"
//  destaque: true aparece no card grande no topo da seção
//  selo: frase curta opcional no card
const KITS = [
  { id: 101, numero: 1, nome: "Kit 1 Econômico", preco: 129.9, imagem: "img/kit-1.jpg",
    itens: ["500g Coxa e Sobrecoxa", "500g Costela", "500g Fígado", "500g Linguiça Fina", "500g Filé de Peito", "500g Pernil em Cubos", "500g Lombo em Bife"] },
  { id: 102, numero: 2, nome: "Kit Semanal", preco: 182.9, imagem: "img/kit-2.jpg",
    itens: ["600g Coxa e Sobrecoxa", "600g Bife Coxão Mole", "600g Filé de Peito de Frango", "600g Carne para Panela", "600g Linguiça Fina", "600g Carne Moída", "600g Bife de Lombo Suíno"] },
  { id: 103, numero: 3, nome: "Kit Churrasco p/ 10 Pessoas", preco: 239.9, imagem: "img/kit-3.jpg", destaque: true, selo: "Perfeito para seu churrasco!",
    itens: ["1kg Mandioca", "1 Pacote Pão de Alho", "700g Picanha", "700g Linguiça p/ Churrasco", "700g Cupim Grill", "700g Lombo Suíno", "700g Asinha Mostarda e Mel"] },
  { id: 104, numero: 4, nome: "Kit Semanal Econômico Plus", preco: 159.9, imagem: "img/kit-4.jpg",
    itens: ["600g Coxa e Sobrecoxa", "600g Costela", "600g Almôndega", "600g Linguiça Fina", "600g Filé de Peito de Frango", "600g Pernil em Cubos", "600g Lombo em Bife"] },
  { id: 105, numero: 5, nome: "Kit Proteína", preco: 199.9, imagem: "img/kit-5.jpg",
    itens: ["600g Bife Bovino", "600g Carne para Panela", "600g Isca para Strogonoff ou Fritar", "600g Carne Moída", "600g Costela", "600g Kibe"] },
  { id: 106, numero: 6, nome: "Kit Churrasco", preco: 189.9, imagem: "img/kit-6.jpg", selo: "Churrasco completo!",
    itens: ["1kg Mandioca", "1 Pacote Pão de Alho", "700g Chorizo Black ou Ancho", "700g Linguiça p/ Churrasco", "700g Fraldinha", "700g Lombo Suíno", "700g Asinha Mostarda e Mel"] },
];
