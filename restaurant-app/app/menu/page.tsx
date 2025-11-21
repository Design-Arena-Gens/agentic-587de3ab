import Link from 'next/link'
import { Search, Filter, Star, Clock } from 'lucide-react'

// Mock data
const products = [
  {
    id: 1,
    name_en: 'Chicken Shawarma Plate',
    name_ar: 'طبق شاورما دجاج',
    price: 35.00,
    rating: 4.8,
    rating_count: 256,
    preparation_time: 20,
    category: 'meals'
  },
  {
    id: 2,
    name_en: 'Beef Burger Combo',
    name_ar: 'وجبة برجر لحم',
    price: 45.00,
    rating: 4.6,
    rating_count: 189,
    preparation_time: 25,
    category: 'meals'
  },
  {
    id: 3,
    name_en: 'Caesar Salad',
    name_ar: 'سلطة سيزر',
    price: 28.00,
    rating: 4.7,
    rating_count: 142,
    preparation_time: 15,
    category: 'meals'
  },
  {
    id: 4,
    name_en: 'Chocolate Cake',
    name_ar: 'كيكة شوكولاتة',
    price: 22.00,
    rating: 4.9,
    rating_count: 320,
    preparation_time: 10,
    category: 'desserts'
  },
  {
    id: 5,
    name_en: 'Cappuccino',
    name_ar: 'كابتشينو',
    price: 15.00,
    rating: 4.5,
    rating_count: 198,
    preparation_time: 5,
    category: 'coffee'
  },
  {
    id: 6,
    name_en: 'Fresh Orange Juice',
    name_ar: 'عصير برتقال طازج',
    price: 12.00,
    rating: 4.8,
    rating_count: 234,
    preparation_time: 5,
    category: 'drinks'
  },
  {
    id: 7,
    name_en: 'Club Sandwich',
    name_ar: 'ساندويش كلوب',
    price: 32.00,
    rating: 4.6,
    rating_count: 167,
    preparation_time: 15,
    category: 'sandwiches'
  },
  {
    id: 8,
    name_en: 'Pancake Stack',
    name_ar: 'برانكيك',
    price: 25.00,
    rating: 4.7,
    rating_count: 211,
    preparation_time: 12,
    category: 'breakfast'
  },
]

const categories = [
  { name: 'All', slug: 'all' },
  { name: 'Meals', slug: 'meals' },
  { name: 'Drinks', slug: 'drinks' },
  { name: 'Desserts', slug: 'desserts' },
  { name: 'Sandwiches', slug: 'sandwiches' },
  { name: 'Coffee', slug: 'coffee' },
  { name: 'Breakfast', slug: 'breakfast' },
]

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Our Menu</h1>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for dishes..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-2 mb-8 pb-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/menu?category=${category.slug}`}
              className="px-6 py-2 bg-white rounded-full border border-gray-300 hover:border-orange-500 hover:text-orange-500 transition whitespace-nowrap"
            >
              {category.name}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden group"
            >
              <div className="aspect-square bg-gray-200 relative">
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                  🍽️
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-500 transition">
                  {product.name_en}
                </h3>
                <p className="text-sm text-gray-500 mb-2 font-arabic">{product.name_ar}</p>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.rating_count})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{product.preparation_time} min</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-orange-500">
                    {product.price.toFixed(2)} SAR
                  </span>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition">
                    Add
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
