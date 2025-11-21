import Link from 'next/link'
import { Clock, Star, TrendingUp, Tag, ChevronRight } from 'lucide-react'

// Mock data - in production this would come from Supabase
const categories = [
  { id: 1, name_en: 'Meals', name_ar: 'وجبات', slug: 'meals', icon: '🍽️' },
  { id: 2, name_en: 'Drinks', name_ar: 'مشروبات', slug: 'drinks', icon: '🥤' },
  { id: 3, name_en: 'Desserts', name_ar: 'حلويات', slug: 'desserts', icon: '🍰' },
  { id: 4, name_en: 'Sandwiches', name_ar: 'سندويشات', slug: 'sandwiches', icon: '🥪' },
  { id: 5, name_en: 'Coffee', name_ar: 'قهوة', slug: 'coffee', icon: '☕' },
  { id: 6, name_en: 'Breakfast', name_ar: 'فطور', slug: 'breakfast', icon: '🍳' },
]

const featuredProducts = [
  {
    id: 1,
    name_en: 'Chicken Shawarma Plate',
    name_ar: 'طبق شاورما دجاج',
    price: 35.00,
    rating: 4.8,
    rating_count: 256,
    preparation_time: 20,
    image: '/placeholder-food.jpg'
  },
  {
    id: 2,
    name_en: 'Beef Burger Combo',
    name_ar: 'وجبة برجر لحم',
    price: 45.00,
    rating: 4.6,
    rating_count: 189,
    preparation_time: 25,
    image: '/placeholder-food.jpg'
  },
  {
    id: 3,
    name_en: 'Caesar Salad',
    name_ar: 'سلطة سيزر',
    price: 28.00,
    rating: 4.7,
    rating_count: 142,
    preparation_time: 15,
    image: '/placeholder-food.jpg'
  },
  {
    id: 4,
    name_en: 'Chocolate Cake',
    name_ar: 'كيكة شوكولاتة',
    price: 22.00,
    rating: 4.9,
    rating_count: 320,
    preparation_time: 10,
    image: '/placeholder-food.jpg'
  },
]

const offers = [
  {
    id: 1,
    title_en: '30% OFF on First Order',
    title_ar: 'خصم 30% على أول طلب',
    description_en: 'Use code: FIRST30',
    description_ar: 'استخدم الكود: FIRST30',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 2,
    title_en: 'Free Delivery',
    title_ar: 'توصيل مجاني',
    description_en: 'On orders above 100 SAR',
    description_ar: 'للطلبات فوق 100 ريال',
    color: 'from-blue-500 to-purple-500'
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="font-arabic">حلو ومالح</span>
              <br />
              Sweet & Salty
            </h1>
            <p className="text-xl mb-6 text-white/90">
              Delicious food delivered to your doorstep in minutes
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>30-40 min delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span>4.8 (2,500+ reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${category.slug}`}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition text-center group"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 group-hover:text-orange-500 transition">
                  {category.name_en}
                </h3>
                <p className="text-sm text-gray-500 font-arabic">{category.name_ar}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Live Offers */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <Tag className="w-6 h-6 text-orange-500" />
              <span>Live Offers</span>
            </h2>
            <Link href="/offers" className="text-orange-500 hover:text-orange-600 flex items-center space-x-1">
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className={`bg-gradient-to-r ${offer.color} text-white rounded-xl p-8 shadow-lg`}
              >
                <h3 className="text-2xl font-bold mb-2">{offer.title_en}</h3>
                <p className="text-sm mb-3 font-arabic">{offer.title_ar}</p>
                <p className="text-white/90 mb-4">{offer.description_en}</p>
                <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
                  Order Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Most Ordered */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <span>Most Ordered</span>
            </h2>
            <Link href="/menu" className="text-orange-500 hover:text-orange-600 flex items-center space-x-1">
              <span>View Menu</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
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
      </section>

      {/* Recommended Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Recommended For You</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
              >
                <div className="aspect-square bg-gray-200 relative">
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    🍽️
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name_en}</h3>
                  <p className="text-sm text-gray-500 mb-2 font-arabic">{product.name_ar}</p>
                  <span className="text-lg font-bold text-orange-500">
                    {product.price.toFixed(2)} SAR
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
