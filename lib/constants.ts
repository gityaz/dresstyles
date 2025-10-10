const basePath = process.env.NODE_ENV === 'production' ? '/dresstyles' : '';

export const categories = [
  {
    id: "traditional",
    name: "Traditional Abayas",
    description: "Timeless elegance with classic designs",
    image: `${basePath}/images/placeholder/traditional.png`,
  },
  {
    id: "contemporary",
    name: "Contemporary Designs",
    description: "Modern styles for today's woman",
    image: `${basePath}/images/placeholder/contemporary.png`,
  },
  {
    id: "luxury",
    name: "Luxury Collection",
    description: "Premium fabrics and exclusive designs",
    image: `${basePath}/images/placeholder/luxury.png`,
  },
  {
    id: "seasonal",
    name: "Seasonal Specials",
    description: "Trending styles for every season",
    image: `${basePath}/images/placeholder/seasonal.png`,
  },
]

export const products = [
  // Traditional Collection
  {
    id: "1",
    name: "Classic Black Embroidered",
    category: "traditional",
    description: "Elegant black abaya with intricate gold embroidery along the sleeves and hem",
    price: 199,
    images: [`${basePath}/images/placeholder/product1.png`],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy"],
    materials: "Premium Nida fabric",
  },
  {
    id: "2",
    name: "Pearl Beaded Elegance",
    category: "traditional",
    description: "Sophisticated abaya adorned with hand-sewn pearl beading",
    price: 249,
    images: [`${basePath}/images/placeholder/product2.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Burgundy"],
    materials: "Soft Crepe",
  },
  // Contemporary Collection
  {
    id: "3",
    name: "Modern Minimalist",
    category: "contemporary",
    description: "Clean lines and contemporary cut for the modern woman",
    price: 179,
    images: [`${basePath}/images/placeholder/product3.png`],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Grey", "Beige"],
    materials: "Lightweight Chiffon",
  },
  {
    id: "4",
    name: "Color Block Design",
    category: "contemporary",
    description: "Bold color blocking with contrasting panels",
    price: 189,
    images: [`${basePath}/images/placeholder/product4.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black/White", "Navy/Beige"],
    materials: "Premium Cotton Blend",
  },
  // Luxury Collection
  {
    id: "5",
    name: "Silk Luxe Edition",
    category: "luxury",
    description: "Pure silk abaya with Swarovski crystal accents",
    price: 499,
    images: [`${basePath}/images/placeholder/product5.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Midnight Blue", "Emerald"],
    materials: "100% Silk",
  },
  {
    id: "6",
    name: "Royal Heritage",
    category: "luxury",
    description: "Inspired by royal heritage with gold thread embroidery",
    price: 599,
    images: [`${basePath}/images/placeholder/product6.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Deep Purple", "Royal Blue"],
    materials: "Velvet and Silk Blend",
  },
  // Seasonal Collection
  {
    id: "7",
    name: "Spring Blossom",
    category: "seasonal",
    description: "Light and airy design perfect for spring",
    price: 159,
    images: [`${basePath}/images/placeholder/product7.png`],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Soft Pink", "Mint Green"],
    materials: "Breathable Linen Blend",
  },
  {
    id: "8",
    name: "Autumn Elegance",
    category: "seasonal",
    description: "Warm tones and cozy fabric for autumn days",
    price: 189,
    images: [`${basePath}/images/placeholder/product8.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rust", "Olive"],
    materials: "Wool Blend",
  },
]

export const testimonials = [
  {
    id: "1",
    name: "Fatima Al-Hassan",
    text: "The quality and elegance of DresStyles abayas are unmatched. I feel confident and beautiful.",
    rating: 5,
  },
  {
    id: "2",
    name: "Aisha Ibrahim",
    text: "Perfect blend of tradition and modernity. The craftsmanship is exceptional.",
    rating: 5,
  },
  {
    id: "3",
    name: "Mariam Sheikh",
    text: "My go-to brand for special occasions. The luxury collection is absolutely stunning.",
    rating: 5,
  },
]