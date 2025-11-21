'use client'

import { Tag, Clock, Copy } from 'lucide-react'

// Mock offers data
const offers = [
  {
    id: 1,
    title_en: '30% OFF on First Order',
    title_ar: 'خصم 30% على أول طلب',
    description_en: 'Get 30% discount on your first order. Valid for all menu items.',
    description_ar: 'احصل على خصم 30% على أول طلب لك. صالح لجميع عناصر القائمة.',
    code: 'FIRST30',
    discount_value: 30,
    min_order_amount: 50,
    end_date: '2024-12-31',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 2,
    title_en: 'Free Delivery',
    title_ar: 'توصيل مجاني',
    description_en: 'Enjoy free delivery on orders above 100 SAR.',
    description_ar: 'استمتع بالتوصيل المجاني للطلبات التي تزيد عن 100 ريال.',
    code: 'FREEDEL',
    discount_value: 10,
    min_order_amount: 100,
    end_date: '2024-12-31',
    color: 'from-blue-500 to-purple-500'
  },
  {
    id: 3,
    title_en: 'Buy 1 Get 1 Free',
    title_ar: 'اشتري واحد واحصل على الثاني مجاناً',
    description_en: 'Buy any burger and get another one free! Limited time offer.',
    description_ar: 'اشتري أي برجر واحصل على آخر مجاناً! عرض لفترة محدودة.',
    code: 'BOGO',
    discount_value: 50,
    min_order_amount: 40,
    end_date: '2024-11-30',
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 4,
    title_en: '20% OFF Weekend Special',
    title_ar: 'خصم 20% عرض نهاية الأسبوع',
    description_en: 'Get 20% off on all orders placed during weekends.',
    description_ar: 'احصل على خصم 20% على جميع الطلبات خلال عطلة نهاية الأسبوع.',
    code: 'WEEKEND20',
    discount_value: 20,
    min_order_amount: 75,
    end_date: '2024-12-31',
    color: 'from-pink-500 to-purple-500'
  },
  {
    id: 5,
    title_en: 'Happy Hour - 50% OFF Drinks',
    title_ar: 'ساعة سعيدة - خصم 50% على المشروبات',
    description_en: 'Enjoy 50% discount on all drinks between 2 PM - 5 PM.',
    description_ar: 'استمتع بخصم 50% على جميع المشروبات بين 2 ظهراً - 5 مساءً.',
    code: 'HAPPY50',
    discount_value: 50,
    min_order_amount: 0,
    end_date: '2024-12-31',
    color: 'from-yellow-500 to-orange-500'
  },
]

export default function OffersPage() {
  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    // In a real app, you'd show a toast notification here
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Special Offers</h1>
          <p className="text-gray-600">Save more with our exclusive deals and promotions</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${offer.color} p-6 text-white`}>
                <div className="flex items-start justify-between mb-3">
                  <Tag className="w-8 h-8" />
                  <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                    {offer.discount_value}% OFF
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{offer.title_en}</h3>
                <p className="text-sm opacity-90 font-arabic">{offer.title_ar}</p>
              </div>

              <div className="p-6">
                <p className="text-gray-700 mb-2">{offer.description_en}</p>
                <p className="text-sm text-gray-500 mb-4 font-arabic">{offer.description_ar}</p>

                {/* Promo Code */}
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Promo Code</p>
                      <p className="font-mono font-bold text-lg text-orange-500">{offer.code}</p>
                    </div>
                    <button
                      onClick={() => copyCode(offer.code)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition"
                      title="Copy code"
                    >
                      <Copy className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  {offer.min_order_amount > 0 && (
                    <div className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                      <span>Min. order: {offer.min_order_amount} SAR</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>Valid until: {new Date(offer.end_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-pink-600 transition">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Terms Section */}
        <div className="mt-12 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold mb-4">Terms & Conditions</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>All offers are subject to availability and may be modified or discontinued at any time.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>Promo codes cannot be combined with other offers unless explicitly stated.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>Minimum order amount must be met before discounts are applied.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>One promo code per order. Delivery fees and taxes may apply.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-500 font-bold">•</span>
              <span>حلو ومالح (Sweet & Salty) reserves the right to modify these terms at any time.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
