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
  { id: 12, nome: "Kit Churrasco (10 pessoas)", categoria: "churrasco", preco: 249.9, unidade: "un", imagem: "img/kit-churrasco.jpg", destaque: false, descricao: "Picanha, linguiça, frango e costela. Consulte a composição.", credito: "Julio Cesar Martins, CC BY-SA 3.0" },
  { id: 13, nome: "Carvão 5kg", categoria: "outros", preco: 29.9, unidade: "un", imagem: "img/carvao.jpg", destaque: false, descricao: "Saco de 5 kg.", credito: "Wikimedia Commons, Attribution" },
  { id: 14, nome: "Sal Grosso 1kg", categoria: "outros", preco: 6.9, unidade: "un", imagem: "", destaque: false, descricao: "Pacote de 1 kg." },
];
