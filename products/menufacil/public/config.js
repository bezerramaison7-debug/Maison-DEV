// Personalize este arquivo para cada estabelecimento. Preços em centavos.
window.MENU_CONFIG = {
  name: "Brasa & Pão",
  initials: "B&P",
  eyebrow: "DA BRASA PARA SUA MESA",
  heroPhoto: 0,
  heroAlt: "Hambúrguer artesanal com cheddar",
  tagline: "Hambúrguer artesanal, feito na brasa.",
  description: "Escolha seus favoritos, monte o pedido e envie direto pelo WhatsApp.",
  demo: true,
  whatsapp: "", // DDI + DDD + número, só dígitos; obrigatório ao desativar demo
  publicUrl: "", // URL HTTPS definitiva; QR usa endereço atual se vazio
  fulfillment: ["Retirada", "Entrega"],
  deliveryFeeCents: 0,
  deliveryFeeConfirmed: false, // se false, entrega será combinada pelo WhatsApp
  paymentMethods: ["Pix", "Dinheiro", "Cartão na entrega/retirada"],
  theme: { accent: "#c54f24", background: "#f8f5ef", ink: "#282521" },
  categories: [
    { id: "burgers", name: "Hambúrgueres" },
    { id: "combos", name: "Combos" },
    { id: "sides", name: "Acompanhamentos" },
    { id: "drinks", name: "Bebidas" },
    { id: "desserts", name: "Sobremesas" }
  ],
  products: [
    { id: "smash", category: "burgers", name: "Smash da Casa", description: "Dois blends na brasa, cheddar derretido, picles e molho da casa.", priceCents: 2890, photo: 0, featured: true, available: true },
    { id: "chicken", category: "burgers", name: "Crispy Chicken", description: "Frango crocante, salada fresca e maionese temperada.", priceCents: 2490, photo: 1, available: true },
    { id: "combo", category: "combos", name: "Combo Brasa para 2", description: "Dois smash burgers e uma porção de batata crocante.", priceCents: 6490, photo: 5, featured: true, available: true },
    { id: "fries", category: "sides", name: "Batata crocante", description: "Porção de batatas douradas com sal e tempero especial.", priceCents: 1590, photo: 2, available: true },
    { id: "cola", category: "drinks", name: "Refrigerante cola", description: "Lata 350 ml, servida gelada.", priceCents: 650, photo: 3, available: true },
    { id: "brownie", category: "desserts", name: "Brownie com sorvete", description: "Brownie de chocolate com uma bola de sorvete de creme.", priceCents: 1890, photo: 4, available: true }
  ]
};
