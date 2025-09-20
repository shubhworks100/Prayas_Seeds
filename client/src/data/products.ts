export interface Product {
  id: string;
  name: string;
  price: string;
  category: 'vegetables' | 'grains' | 'herbs';
  sku: string;
  mou: string;
  image: string;
  description: string;
  bestseller: boolean;
}

export const products: Product[] = [
  {
    id: 'tomato',
    name: 'Organic Tomato Seeds',
    price: '₹245',
    category: 'vegetables',
    sku: 'TS-001',
    mou: '500g',
    image: 'https://images.unsplash.com/photo-1592841200221-4e11e06ec340?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'High-yield, disease-resistant variety perfect for organic farming.',
    bestseller: true
  },
  {
    id: 'wheat',
    name: 'Premium Wheat Seeds',
    price: '₹180',
    category: 'grains',
    sku: 'WS-001',
    mou: '1kg',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'Drought-resistant wheat variety with superior grain quality.',
    bestseller: true
  },
  {
    id: 'pepper',
    name: 'Bell Pepper Seeds',
    price: '₹320',
    category: 'vegetables',
    sku: 'BP-001',
    mou: '250g',
    image: 'https://images.unsplash.com/photo-1583663848850-46af132dc013?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'Colorful, nutritious peppers with excellent storage life.',
    bestseller: false
  },
  {
    id: 'lettuce',
    name: 'Lettuce Variety Pack',
    price: '₹285',
    category: 'vegetables',
    sku: 'LV-001',
    mou: '200g',
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'Multiple lettuce varieties for continuous harvest cycles.',
    bestseller: true
  },
  {
    id: 'rice',
    name: 'Organic Rice Seeds',
    price: '₹220',
    category: 'grains',
    sku: 'RS-001',
    mou: '2kg',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'High-yield basmati variety with premium grain quality.',
    bestseller: true
  },
  {
    id: 'basil',
    name: 'Organic Basil Seeds',
    price: '₹150',
    category: 'herbs',
    sku: 'BS-001',
    mou: '100g',
    image: 'https://images.unsplash.com/photo-1618125465197-0d5e6ab33800?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'Aromatic basil variety perfect for culinary and medicinal use.',
    bestseller: false
  },
  {
    id: 'corn',
    name: 'Sweet Corn Seeds',
    price: '₹195',
    category: 'grains',
    sku: 'SC-001',
    mou: '500g',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'Sweet, tender corn variety with high sugar content.',
    bestseller: false
  },
  {
    id: 'spinach',
    name: 'Organic Spinach Seeds',
    price: '₹175',
    category: 'vegetables',
    sku: 'SP-001',
    mou: '300g',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250',
    description: 'Fast-growing spinach variety rich in nutrients.',
    bestseller: true
  }
];
