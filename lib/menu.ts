export type Option = {
  id: string
  label: string
  price: number
}

export type OptionGroup = {
  id: string
  title: string
  description?: string
  required: boolean
  type: 'single' | 'multiple'
  priceMode?: 'fixed'
  max?: number
  options: Option[]
}

export type Badge = 'popular' | 'discount' | 'new' | 'veggie'

export type Product = {
  id: string
  categoryId: string
  additionalCategoryIds?: string[]
  name: string
  description: string
  longDescription: string
  price: number
  originalPrice?: number
  image: string
  badges: Badge[]
  serves?: string
  groups: OptionGroup[]
}

export type Category = {
  id: string
  name: string
}

export const categories: Category[] = [
  { id: 'promocoes', name: 'Promoções' },
  { id: 'burgers', name: 'Almoço' },
  { id: 'acompanhamentos', name: 'Acompanhamentos' },
  { id: 'bebidas', name: 'Bebidas' },
  { id: 'sobremesas', name: 'Sobremesas' },
]

const doneness: OptionGroup = {
  id: 'ponto',
  title: 'Escolha o ponto da carne',
  description: 'Escolha 1 opção',
  required: true,
  type: 'single',
  options: [
    { id: 'mal', label: 'Mal passado', price: 0 },
    { id: 'ao-ponto', label: 'Ao ponto', price: 0 },
    { id: 'bem', label: 'Bem passado', price: 0 },
  ],
}

const burgerAddons: OptionGroup = {
  id: 'adicionais',
  title: 'Turbine seu burger',
  description: 'Escolha até 4 opções',
  required: false,
  type: 'multiple',
  max: 4,
  options: [
    { id: 'queijo', label: 'Queijo extra', price: 4 },
    { id: 'bacon', label: 'Bacon', price: 5 },
    { id: 'ovo', label: 'Ovo', price: 3 },
    { id: 'cebola', label: 'Cebola caramelizada', price: 3.5 },
    { id: 'carne', label: 'Carne extra 150g', price: 9 },
  ],
}

const proteins: OptionGroup = {
  id: 'proteinas',
  title: 'Escolha as proteínas',
  required: true,
  type: 'multiple',
  options: [
    { id: 'bife', label: 'Bife acebolado', price: 0 },
    { id: 'frango-grelhado', label: 'Frango grelhado', price: 0 },
    { id: 'frango-frito', label: 'Frango frito', price: 0 },
    { id: 'linguica', label: 'Linguiça toscana', price: 0 },
    { id: 'carne-panela', label: 'Carne de panela', price: 0 },
    { id: 'peixe', label: 'Filé de peixe empanado', price: 0 },
    { id: 'ovo', label: 'Ovo frito', price: 0 },
  ],
}

const lunchExtras: OptionGroup = {
  id: 'extras-almoco',
  title: 'Adicionais',
  description: 'Escolha até 3 opções',
  required: false,
  type: 'multiple',
  max: 3,
  options: [
    { id: 'batata', label: 'Porção de batata frita', price: 6 },
    { id: 'banana', label: 'Banana à milanesa', price: 4 },
    { id: 'ovo-extra', label: 'Ovo extra', price: 3 },
    { id: 'vinagrete', label: 'Vinagrete', price: 2 },
  ],
}

const drinkChoice: OptionGroup = {
  id: 'bebida',
  title: 'Escolha sua bebida',
  description: 'Escolha 1 opção',
  required: true,
  type: 'single',
  options: [
    { id: 'coca', label: 'Refrigerante cola 350ml', price: 0 },
    { id: 'guarana', label: 'Guaraná 350ml', price: 0 },
    { id: 'suco-goiaba-500ml', label: 'Suco 500ml', price: 3 },
  ],
}

const doceDeLeiteSizes: OptionGroup = {
  id: 'tamanho',
  title: 'Escolha o tamanho',
  description: 'Escolha 1 opção',
  required: true,
  type: 'single',
  priceMode: 'fixed',
  options: [
    { id: 'pequeno', label: 'Pequeno', price: 4 },
    { id: 'medio', label: 'Médio', price: 6 },
    { id: 'grande', label: 'Grande', price: 13 },
  ],
}

const tortaFlavors: OptionGroup = {
  id: 'sabor',
  title: 'Escolha o sabor',
  description: 'Escolha 1 opção',
  required: true,
  type: 'single',
  options: [
    { id: 'chocolate', label: 'Chocolate', price: 0 },
    { id: 'limao', label: 'Limão', price: 0 },
    { id: 'morango', label: 'Morango', price: 0 },
  ],
}

export const products: Product[] = [
  {
    id: 'quentinha-grande',
    categoryId: 'burgers',
    additionalCategoryIds: ['promocoes'],
    name: 'Quentinha Grande',
    description: 'Arroz, feijão, guarnições e até 3 proteínas à sua escolha.',
    longDescription:
      'Quentinha caprichada com arroz branco, feijão, farofa, salada fresca e guarnição do dia. Escolha até 3 proteínas para montar o seu almoço.',
    price: 28.9,
    image: '/images/quentinha-grande.png',
    badges: ['popular'],
    serves: 'Serve 1 pessoa',
    groups: [{ ...proteins, description: 'Escolha até 3 opções', max: 3 }, lunchExtras],
  },
  {
    id: 'quentinha-media',
    categoryId: 'burgers',
    additionalCategoryIds: ['promocoes'],
    name: 'Quentinha Média',
    description: 'Arroz, feijão, guarnições e até 2 proteínas à sua escolha.',
    longDescription:
      'Quentinha com arroz branco, feijão, farofa, salada fresca e guarnição do dia. Escolha até 2 proteínas para montar o seu almoço.',
    price: 25.9,
    image: '/images/quentinha-media.png',
    badges: [],
    serves: 'Serve 1 pessoa',
    groups: [{ ...proteins, description: 'Escolha até 2 opções', max: 2 }, lunchExtras],
  },
  {
    id: 'lasanha-frango',
    categoryId: 'acompanhamentos',
    name: 'Lasanha de Frango',
    description: 'Frango desfiado, molho branco e queijo gratinado. Serve 1 pessoa.',
    longDescription:
      'Camadas de massa fresca recheadas com frango desfiado temperado e molho branco cremoso, finalizadas com queijo gratinado no forno. Porção individual, serve 1 pessoa.',
    price: 14.9,
    image: '/images/lasanha-frango.jpg',
    badges: ['popular'],
    serves: 'Serve 1 pessoa',
    groups: [],
  },
  {
    id: 'panqueca-carne',
    categoryId: 'acompanhamentos',
    name: 'Panqueca de Carne',
    description: 'Recheada com carne moída, molho de tomate e queijo. Serve 1 pessoa.',
    longDescription:
      'Panquecas caseiras recheadas com carne moída bem temperada, cobertas com molho de tomate artesanal e queijo derretido. Porção individual, serve 1 pessoa.',
    price: 14.9,
    image: '/images/panqueca-carne.jpg',
    badges: [],
    serves: 'Serve 1 pessoa',
    groups: [],
  },
  {
    id: 'refrigerante',
    categoryId: 'bebidas',
    name: 'Refrigerante Lata',
    description: 'Lata 350ml bem gelada.',
    longDescription: 'Refrigerante em lata de 350ml, servido bem gelado.',
    price: 7.5,
    image: '/images/refrigerante-lata.jpg',
    badges: [],
    groups: [
      {
        id: 'sabor',
        title: 'Escolha o sabor',
        description: 'Escolha 1 opção',
        required: true,
        type: 'single',
        options: [
          { id: 'cola', label: 'Cola', price: 0 },
          { id: 'cola-zero', label: 'Cola Zero', price: 0 },
          { id: 'guarana', label: 'Guaraná', price: 0 },
        ],
      },
    ],
  },
  {
    id: 'suco-goiaba-500ml',
    categoryId: 'bebidas',
    name: 'Suco 500ml',
    description: 'Suco de goiaba gelado. 500ml.',
    longDescription:
      'Suco de goiaba servido gelado em copo de 500ml.',
    price: 9,
    image: '/images/suco-goiaba.jpg',
    badges: [],
    groups: [],
  },
  {
    id: 'doce-de-leite',
    categoryId: 'sobremesas',
    name: 'Doce de Leite',
    description: 'Doce de leite disponível em três tamanhos.',
    longDescription: 'Doce de leite cremoso. Escolha entre os tamanhos pequeno, médio e grande.',
    price: 4,
    image: '/images/doce-de-leite.jpg',
    badges: [],
    groups: [doceDeLeiteSizes],
  },
  {
    id: 'torta',
    categoryId: 'sobremesas',
    name: 'Fatia de Torta',
    description: 'Fatia de torta por R$ 15,00. Escolha entre chocolate, limão e morango.',
    longDescription: 'Fatia de torta por R$ 15,00, disponível nos sabores chocolate, limão e morango.',
    price: 15,
    image: '/images/torta-doce.jpg',
    badges: [],
    groups: [tortaFlavors],
  },
]

export const DELIVERY_FEE = 6.9

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatBRL(value: number) {
  return brl.format(value)
}

export function discountPercent(product: Product) {
  if (!product.originalPrice) return 0
  return Math.round((1 - product.price / product.originalPrice) * 100)
}
