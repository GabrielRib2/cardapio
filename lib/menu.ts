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
  max?: number
  options: Option[]
}

export type Badge = 'popular' | 'discount' | 'new' | 'veggie'

export type Product = {
  id: string
  categoryId: string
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
  { id: 'burgers', name: 'Burgers' },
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

const drinkChoice: OptionGroup = {
  id: 'bebida',
  title: 'Escolha sua bebida',
  description: 'Escolha 1 opção',
  required: true,
  type: 'single',
  options: [
    { id: 'coca', label: 'Refrigerante cola 350ml', price: 0 },
    { id: 'guarana', label: 'Guaraná 350ml', price: 0 },
    { id: 'limonada', label: 'Limonada suíça 400ml', price: 3 },
  ],
}

const sauces: OptionGroup = {
  id: 'molhos',
  title: 'Molhos',
  description: 'Escolha até 2 opções',
  required: false,
  type: 'multiple',
  max: 2,
  options: [
    { id: 'maionese', label: 'Maionese da casa', price: 2 },
    { id: 'barbecue', label: 'Barbecue defumado', price: 2 },
    { id: 'cheddar', label: 'Cheddar cremoso', price: 4 },
  ],
}

const sideSize: OptionGroup = {
  id: 'tamanho',
  title: 'Tamanho',
  description: 'Escolha 1 opção',
  required: true,
  type: 'single',
  options: [
    { id: 'p', label: 'Individual', price: 0 },
    { id: 'g', label: 'Para dividir', price: 8 },
  ],
}

const iceCream: OptionGroup = {
  id: 'extras',
  title: 'Extras',
  required: false,
  type: 'multiple',
  max: 2,
  options: [
    { id: 'bola', label: 'Bola extra de sorvete', price: 5 },
    { id: 'calda', label: 'Calda de chocolate extra', price: 3 },
  ],
}

export const products: Product[] = [
  {
    id: 'combo-classico',
    categoryId: 'promocoes',
    name: 'Combo Clássico',
    description: 'Burger clássico, batata rústica e bebida à sua escolha.',
    longDescription:
      'Nosso burger clássico de 150g com cheddar, alface, tomate e maionese da casa no pão brioche, acompanhado de batata rústica individual e uma bebida gelada.',
    price: 39.9,
    originalPrice: 52.9,
    image: '/images/combo.png',
    badges: ['discount', 'popular'],
    serves: 'Serve 1 pessoa',
    groups: [doneness, drinkChoice, burgerAddons],
  },
  {
    id: 'smash-duplo-promo',
    categoryId: 'promocoes',
    name: 'Smash Duplo do Dia',
    description: 'Dois smash de 90g, american cheese, picles e cebola.',
    longDescription:
      'Duas carnes smash de 90g bem seladas na chapa, american cheese derretido, picles, cebola caramelizada e molho especial no pão de batata. Só hoje com preço especial.',
    price: 27.9,
    originalPrice: 34.9,
    image: '/images/smash-burger.png',
    badges: ['discount'],
    serves: 'Serve 1 pessoa',
    groups: [burgerAddons],
  },
  {
    id: 'classico',
    categoryId: 'burgers',
    name: 'Brasa Clássico',
    description: 'Blend 150g, cheddar, alface, tomate e maionese da casa.',
    longDescription:
      'Blend bovino de 150g grelhado na brasa, cheddar inglês, alface americana, tomate fresco e maionese da casa no pão brioche selado na manteiga.',
    price: 32.9,
    image: '/images/classic-burger.png',
    badges: ['popular'],
    serves: 'Serve 1 pessoa',
    groups: [doneness, burgerAddons],
  },
  {
    id: 'smash-duplo',
    categoryId: 'burgers',
    name: 'Smash Duplo',
    description: 'Dois smash 90g, american cheese, picles e molho especial.',
    longDescription:
      'Duas carnes smash de 90g bem seladas na chapa, american cheese derretido, picles, cebola caramelizada e molho especial no pão de batata.',
    price: 34.9,
    image: '/images/smash-burger.png',
    badges: ['popular'],
    serves: 'Serve 1 pessoa',
    groups: [burgerAddons],
  },
  {
    id: 'bacon-supremo',
    categoryId: 'burgers',
    name: 'Bacon Supremo',
    description: 'Blend 180g, bacon crocante, cheddar, onion rings e barbecue.',
    longDescription:
      'Blend bovino de 180g, fatias generosas de bacon crocante, cheddar, onion rings empanados e barbecue defumado no pão com gergelim.',
    price: 42.9,
    image: '/images/bacon-burger.png',
    badges: ['new'],
    serves: 'Serve 1 pessoa',
    groups: [doneness, burgerAddons],
  },
  {
    id: 'veggie',
    categoryId: 'burgers',
    name: 'Veggie da Horta',
    description: 'Burger de grão-de-bico, abacate, rúcula e tomate.',
    longDescription:
      'Hambúrguer artesanal de grão-de-bico e especiarias, abacate amassado, rúcula, tomate e maionese verde no pão integral. 100% vegetal.',
    price: 31.9,
    image: '/images/veggie-burger.png',
    badges: ['veggie'],
    serves: 'Serve 1 pessoa',
    groups: [
      {
        ...burgerAddons,
        options: burgerAddons.options.filter((o) => ['cebola'].includes(o.id)).concat([
          { id: 'abacate', label: 'Abacate extra', price: 4 },
          { id: 'queijo-vegano', label: 'Queijo vegano', price: 5 },
        ]),
        description: 'Escolha até 3 opções',
        max: 3,
      },
    ],
  },
  {
    id: 'batata-rustica',
    categoryId: 'acompanhamentos',
    name: 'Batata Rústica',
    description: 'Batatas com casca, alecrim e flor de sal.',
    longDescription:
      'Batatas cortadas à mão com casca, fritas em duas etapas para ficarem crocantes por fora e macias por dentro, finalizadas com alecrim e flor de sal.',
    price: 16.9,
    image: '/images/fries.png',
    badges: ['popular'],
    groups: [sideSize, sauces],
  },
  {
    id: 'onion-rings',
    categoryId: 'acompanhamentos',
    name: 'Onion Rings',
    description: 'Anéis de cebola empanados na cerveja com molho ranch.',
    longDescription:
      'Anéis de cebola empanados em massa de cerveja artesanal, super crocantes, servidos com molho ranch da casa.',
    price: 18.9,
    image: '/images/onion-rings.png',
    badges: [],
    groups: [sideSize, sauces],
  },
  {
    id: 'refrigerante',
    categoryId: 'bebidas',
    name: 'Refrigerante Lata',
    description: 'Lata 350ml bem gelada.',
    longDescription: 'Refrigerante em lata de 350ml, servido bem gelado.',
    price: 7.5,
    image: '/images/soda.png',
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
    id: 'limonada',
    categoryId: 'bebidas',
    name: 'Limonada Suíça',
    description: 'Limão, leite condensado e gelo. 400ml.',
    longDescription:
      'Clássica limonada suíça batida com limão taiti inteiro, leite condensado e muito gelo. Copo de 400ml.',
    price: 12.9,
    image: '/images/lemonade.png',
    badges: [],
    groups: [],
  },
  {
    id: 'milkshake',
    categoryId: 'bebidas',
    name: 'Milkshake de Chocolate',
    description: 'Sorvete cremoso, chocolate belga e chantilly. 400ml.',
    longDescription:
      'Milkshake cremoso de sorvete de baunilha batido com chocolate belga, finalizado com chantilly e calda de chocolate. Copo de 400ml.',
    price: 21.9,
    originalPrice: 25.9,
    image: '/images/milkshake.png',
    badges: ['discount'],
    groups: [iceCream],
  },
  {
    id: 'brownie',
    categoryId: 'sobremesas',
    name: 'Brownie com Sorvete',
    description: 'Brownie quentinho com sorvete de baunilha e calda.',
    longDescription:
      'Brownie de chocolate meio amargo servido quentinho com uma bola de sorvete de baunilha e calda de chocolate.',
    price: 22.9,
    image: '/images/brownie.png',
    badges: ['popular'],
    groups: [iceCream],
  },
  {
    id: 'petit-gateau',
    categoryId: 'sobremesas',
    name: 'Petit Gâteau',
    description: 'Bolinho de chocolate com recheio cremoso e sorvete.',
    longDescription:
      'Bolinho de chocolate com centro cremoso e derretido, acompanhado de sorvete de baunilha e morangos frescos.',
    price: 24.9,
    image: '/images/petit-gateau.png',
    badges: [],
    groups: [iceCream],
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
