// =====================================================
//  CONFIGURAÇÃO DA LOJA — edite só este arquivo
// =====================================================
const LOJA = {
  nome: "Frigorífico GR",
  slogan: "Carne fresca. Churrasco garantido.",
  // Número do WhatsApp com DDI + DDD, só números (ex: 5511999999999)
  whatsapp: "5500000000000",
  instagram: "https://www.instagram.com/frigorificogr",
  cidade: "Sua cidade",
  taxaEntrega: 0, // 0 = "a combinar"
  pagamentos: ["Pix", "Dinheiro", "Cartão (na entrega)"],
};

// Categorias exibidas nos botões do topo
const CATEGORIAS = [
  { id: "bovinos", nome: "Bovinos", icone: "🥩" },
  { id: "suinos", nome: "Suínos", icone: "🐖" },
  { id: "aves", nome: "Aves", icone: "🍗" },
  { id: "churrasco", nome: "Churrasco", icone: "🔥" },
  { id: "outros", nome: "Outros", icone: "🧂" },
];

// Produtos
//  unidade: "kg" (vende de 0,5 em 0,5 kg) ou "un" (unidade/pacote)
//  imagem: caminho da foto, ex: "img/picanha.jpg" (deixe "" para usar o ícone)
//  destaque: true aparece em "Mais vendidos"
const PRODUTOS = [
  { id: 1, nome: "Picanha", categoria: "bovinos", preco: 79.9, unidade: "kg", imagem: "", destaque: true, descricao: "Capa de gordura uniforme, ideal para churrasco." },
  { id: 2, nome: "Alcatra", categoria: "bovinos", preco: 44.9, unidade: "kg", imagem: "", destaque: true, descricao: "Macia e versátil: bife, assado ou churrasco." },
  { id: 3, nome: "Contra-filé", categoria: "bovinos", preco: 49.9, unidade: "kg", imagem: "", destaque: false, descricao: "Sabor marcante, ótimo na chapa." },
  { id: 4, nome: "Fraldinha", categoria: "bovinos", preco: 42.9, unidade: "kg", imagem: "", destaque: false, descricao: "Suculenta e cheia de sabor." },
  { id: 5, nome: "Costela Bovina", categoria: "bovinos", preco: 26.9, unidade: "kg", imagem: "", destaque: true, descricao: "Perfeita para fogo de chão ou panela de pressão." },
  { id: 6, nome: "Carne Moída (Patinho)", categoria: "bovinos", preco: 36.9, unidade: "kg", imagem: "", destaque: false, descricao: "Moída na hora, baixo teor de gordura." },
  { id: 7, nome: "Pernil Suíno", categoria: "suinos", preco: 22.9, unidade: "kg", imagem: "", destaque: false, descricao: "Ótimo assado, com ou sem osso." },
  { id: 8, nome: "Costelinha Suína", categoria: "suinos", preco: 27.9, unidade: "kg", imagem: "", destaque: true, descricao: "Para churrasco ou barbecue." },
  { id: 9, nome: "Linguiça Toscana", categoria: "churrasco", preco: 24.9, unidade: "kg", imagem: "", destaque: true, descricao: "Tempero da casa." },
  { id: 10, nome: "Coxinha da Asa", categoria: "aves", preco: 21.9, unidade: "kg", imagem: "", destaque: false, descricao: "Temperada ou natural." },
  { id: 11, nome: "Filé de Peito", categoria: "aves", preco: 23.9, unidade: "kg", imagem: "", destaque: false, descricao: "Sem pele e sem osso." },
  { id: 12, nome: "Kit Churrasco (10 pessoas)", categoria: "churrasco", preco: 249.9, unidade: "un", imagem: "", destaque: false, descricao: "Picanha, linguiça, frango e costela. Consulte a composição." },
  { id: 13, nome: "Carvão 5kg", categoria: "outros", preco: 29.9, unidade: "un", imagem: "", destaque: false, descricao: "Saco de 5 kg." },
  { id: 14, nome: "Sal Grosso 1kg", categoria: "outros", preco: 6.9, unidade: "un", imagem: "", destaque: false, descricao: "Pacote de 1 kg." },
];
