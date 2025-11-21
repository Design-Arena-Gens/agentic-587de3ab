'use client'

import { Package, Clock, CheckCircle, XCircle, Truck, MapPin } from 'lucide-react'
import Link from 'next/link'

// Mock data
const orders = [
  {
    id: '1',
    order_number: 'ORD-20231121-00001',
    status: 'delivered',
    total: 125.50,
    created_at: '2023-11-21T10:30:00',
    delivered_at: '2023-11-21T11:15:00',
    items: [
      { name_en: 'Chicken Shawarma Plate', quantity: 2, price: 35.00 },
      { name_en: 'Fresh Orange Juice', quantity: 2, price: 12.00 },
    ]
  },
  {
    id: '2',
    order_number: 'ORD-20231120-00045',
    status: 'out_for_delivery',
    total: 89.00,
    created_at: '2023-11-20T14:20:00',
    estimated_delivery_time: '2023-11-20T15:10:00',
    items: [
      { name_en: 'Beef Burger Combo', quantity: 1, price: 45.00 },
      { name_en: 'Chocolate Cake', quantity: 1, price: 22.00 },
    ]
  },
  {
    id: '3',
    order_number: 'ORD-20231119-00089',
    status: 'preparing',
    total: 67.00,
    created_at: '2023-11-19T12:45:00',
    items: [
      { name_en: 'Caesar Salad', quantity: 1, price: 28.00 },
      { name_en: 'Cappuccino', quantity: 2, price: 15.00 },
    ]
  },
  {
    id: '4',
    order_number: 'ORD-20231118-00156',
    status: 'cancelled',
    total: 52.00,
    created_at: '2023-11-18T18:00:00',
    cancelled_at: '2023-11-18T18:05:00',
    cancellation_reason: 'Changed my mind',
    items: [
      { name_en: 'Club Sandwich', quantity: 1, price: 32.00 },
    ]
  },
]

const statusConfig = {
  pending: { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-50', label: 'Pending' },
  confirmed: { icon: CheckCircle, color: 'text-blue-500', bg: 'bg-blue-50', label: 'Confirmed' },
  preparing: { icon: Package, color: 'text-purple-500', bg: 'bg-purple-50', label: 'Preparing' },
  out_for_delivery: { icon: Truck, color: 'text-orange-500', bg: 'bg-orange-50', label: 'Out for Delivery' },
  delivered: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', label: 'Delivered' },
  cancelled: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', label: 'Cancelled' },
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-6">Start ordering delicious food now!</p>
            <Link
              href="/menu"
              className="inline-block bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-pink-600 transition"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const config = statusConfig[order.status as keyof typeof statusConfig]
              const StatusIcon = config.icon

              return (
                <div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{order.order_number}</h3>
                      <p className="text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className={`flex items-center space-x-2 ${config.bg} ${config.color} px-3 py-1 rounded-full`}>
                      <StatusIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">{config.label}</span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="border-t border-b py-4 mb-4 space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-700">
                          {item.quantity}x {item.name_en}
                        </span>
                        <span className="text-gray-900 font-medium">
                          {(item.quantity * item.price).toFixed(2)} SAR
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Total</p>
                      <p className="text-xl font-bold text-orange-500">{order.total.toFixed(2)} SAR</p>
                    </div>

                    <div className="flex space-x-2">
                      {order.status === 'delivered' && (
                        <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition">
                          Reorder
                        </button>
                      )}
                      <Link
                        href={`/orders/${order.id}`}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>

                  {/* Delivery Tracking */}
                  {order.status === 'out_for_delivery' && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span>Your order is on its way!</span>
                      </div>
                      <div className="bg-orange-50 rounded-lg p-3">
                        <p className="text-sm font-medium text-orange-700">
                          Estimated arrival: {new Date(order.estimated_delivery_time!).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Cancellation Info */}
                  {order.status === 'cancelled' && order.cancellation_reason && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Reason:</span> {order.cancellation_reason}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
