import axios from 'axios'

// Configure axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('luxury_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('luxury_token')
      localStorage.removeItem('luxury_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Mock data for development
export const mockProducts = [
  {
    id: '1',
    name: 'Evening Gown',
    category: 'Dresses',
    brand: 'Luxury Couture',
    price: 1299.99,
    originalPrice: 1599.99,
    rating: 4.8,
    reviewCount: 127,
    description: 'Exquisite silk evening gown with hand-embroidered details and a flowing silhouette that exudes elegance.',
    images: [
      'https://img.freepik.com/premium-photo/fashion-clothes-trendy-luxury-boutique-store_220770-15810.jpg',
      'https://img.freepik.com/premium-photo/fashion-clothes-trendy-luxury-boutique-store_220770-15810.jpg',
      'https://img.freepik.com/premium-photo/wellknown-brand-clothing-store-displays-variety_943281-26735.jpg?w=2000'
    ],
    colors: ['Black', 'Navy', 'Burgundy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    featured: true,
    tags: ['Evening', 'Formal', 'Silk', 'Embroidered']
  },
  {
    id: '2',
    name: 'Cashmere Coat',
    category: 'Outerwear',
    brand: 'Premium Wool',
    price: 899.99,
    originalPrice: 1099.99,
    rating: 4.9,
    reviewCount: 89,
    description: 'Luxurious cashmere blend coat with a tailored fit and classic design that never goes out of style.',
    images: [
      'https://img.freepik.com/premium-photo/fashion-clothes-trendy-luxury-boutique-store-ai-generated-illustration_87561-6303.jpg',
      'https://tse4.mm.bing.net/th/id/OIP.ZwRtXcinKZN9u0MGDcGXZwAAAA?r=0&w=320&h=480&rs=1&pid=ImgDetMain&o=7&rm=3',
      'https://via.placeholder.com/600x800/f3f4f6/9ca3af?text=Cashmere+Coat+3'
    ],
    colors: ['Camel', 'Charcoal', 'Cream'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featured: true,
    tags: ['Winter', 'Classic', 'Cashmere', 'Tailored']
  },
  {
    id: '3',
    name: 'Leather Handbag',
    category: 'Accessories',
    brand: 'Italian Craft',
    price: 599.99,
    originalPrice: 749.99,
    rating: 4.7,
    reviewCount: 156,
    description: 'Handcrafted Italian leather handbag with premium hardware and spacious interior for everyday luxury.',
    images: [
      'https://wallpaperaccess.com/full/9106737.jpg',
      'https://tse4.mm.bing.net/th/id/OIP.ZwRtXcinKZN9u0MGDcGXZwAAAA?r=0&w=320&h=480&rs=1&pid=ImgDetMain&o=7&rm=3',
      'https://via.placeholder.com/600x800/f3f4f6/9ca3af?text=Leather+Handbag+3'
    ],
    colors: ['Tan', 'Black', 'Burgundy'],
    sizes: ['One Size'],
    inStock: true,
    featured: false,
    tags: ['Leather', 'Italian', 'Handcrafted', 'Premium']
  },
  {
    id: '4',
    name: 'Kurti',
    category: 'Tops',
    brand: 'Elegant Silks',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.6,
    reviewCount: 203,
    description: 'Elegant silk blouse with a modern cut and versatile design perfect for both professional and casual settings.',
    images: [
      'https://i.pinimg.com/originals/b3/75/8d/b3758def027cca53e9cd811dedee440b.jpg',
      'https://via.placeholder.com/600x800/f3f4f6/9ca3af?text=Silk+Blouse+2',
      'https://via.placeholder.com/600x800/f3f4f6/9ca3af?text=Silk+Blouse+3'
    ],
    colors: ['White', 'Blush', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    featured: false,
    tags: ['Silk', 'Professional', 'Versatile', 'Modern']
  },
  {
    id: '5',
    name: 'Wool Trousers',
    category: 'Bottoms',
    brand: 'Tailored Fit',
    price: 399.99,
    originalPrice: 499.99,
    rating: 4.5,
    reviewCount: 178,
    description: 'Premium wool trousers with a tailored fit and classic design that provides comfort and sophistication.',
    images: [
      'https://th.bing.com/th/id/R.09b2c007eafc1743670d5876eacf9e28?rik=HGQq1DCWT68zBg&riu=http%3a%2f%2f3.bp.blogspot.com%2f-161s3Hht93A%2fVcBnDCwA_kI%2fAAAAAAAAQGM%2fUJtnS474WoQ%2fs1600%2fNew-Simple-Dress-Designs-2015-For-Women-7.jpg&ehk=%2fC2quOrf7GcbfP56ZzRW%2bLd2PkWuH07ef622qHocWqQ%3d&risl=&pid=ImgRaw&r=0',
      'https://via.placeholder.com/600x800/f3f4f6/9ca3af?text=Wool+Trousers+2',
      'https://via.placeholder.com/600x800/f3f4f6/9ca3af?text=Wool+Trousers+3'
    ],
    colors: ['Charcoal', 'Navy', 'Beige'],
    sizes: ['30', '32', '34', '36', '38'],
    inStock: true,
    featured: false,
    tags: ['Wool', 'Tailored', 'Classic', 'Professional']
  },
  {
    id: '6',
    name: 'Pearl Necklace',
    category: 'Jewelry',
    brand: 'Ocean Gems',
    price: 799.99,
    originalPrice: 999.99,
    rating: 4.9,
    reviewCount: 92,
    description: 'Elegant freshwater pearl necklace with sterling silver clasp, perfect for adding sophistication to any outfit.',
    images: [
      'https://i.pinimg.com/236x/7a/ca/9c/7aca9c00b7a693fb6e03598e6f3d9c5b.jpg',
      'https://i.pinimg.com/236x/7a/ca/9c/7aca9c00b7a693fb6e03598e6f3d9c5b.jpg',
      'https://i.pinimg.com/236x/7a/ca/9c/7aca9c00b7a693fb6e03598e6f3d9c5b.jpg'
    ],
    colors: ['White', 'Pink', 'Lavender'],
    sizes: ['16"', '18"', '20"'],
    inStock: true,
    featured: true,
    tags: ['Pearls', 'Freshwater', 'Sterling Silver', 'Elegant']
  }
]

export const mockCategories = [
  { id: '1', name: 'Dresses', count: 24, image: 'https://i.pinimg.com/236x/7a/ca/9c/7aca9c00b7a693fb6e03598e6f3d9c5b.jpg' },
  { id: '2', name: 'Outerwear', count: 18, image: 'https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=Outerwear' },
  { id: '3', name: 'Tops', count: 32, image: 'https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=Tops' },
  { id: '4', name: 'Bottoms', count: 28, image: 'https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=Bottoms' },
  { id: '5', name: 'Accessories', count: 45, image: 'https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=Accessories' },
  { id: '6', name: 'Jewelry', count: 36, image: 'https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=Jewelry' }
]

export const mockBrands = [
  { id: '1', name: 'Luxury Couture', count: 15 },
  { id: '2', name: 'Premium Wool', count: 12 },
  { id: '3', name: 'Italian Craft', count: 8 },
  { id: '4', name: 'Elegant Silks', count: 20 },
  { id: '5', name: 'Tailored Fit', count: 18 },
  { id: '6', name: 'Ocean Gems', count: 25 }
]

// Mock API functions
export const getProducts = async (filters = {}) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  let filteredProducts = [...mockProducts]

  if (filters.category) {
    filteredProducts = filteredProducts.filter(product =>
      product.category.toLowerCase() === filters.category.toLowerCase()
    )
  }

  if (filters.brand) {
    filteredProducts = filteredProducts.filter(product =>
      product.brand.toLowerCase() === filters.brand.toLowerCase()
    )
  }

  if (filters.minPrice) {
    filteredProducts = filteredProducts.filter(product =>
      product.price >= filters.minPrice
    )
  }

  if (filters.maxPrice) {
    filteredProducts = filteredProducts.filter(product =>
      product.price <= filters.maxPrice
    )
  }

  if (filters.search) {
    const searchTerm = filters.search.toLowerCase()
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm)
    )
  }

  return {
    products: filteredProducts,
    total: filteredProducts.length,
    page: filters.page || 1,
    limit: filters.limit || 12
  }
}

export const getProductById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300))
  return mockProducts.find(product => product.id === id)
}

export const getCategories = async () => {
  await new Promise(resolve => setTimeout(resolve, 200))
  return mockCategories
}

export const getBrands = async () => {
  await new Promise(resolve => setTimeout(resolve, 200))
  return mockBrands
}

export default api 