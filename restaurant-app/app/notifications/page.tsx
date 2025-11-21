'use client'

import { Bell, Package, Tag, Info, X } from 'lucide-react'
import { useState } from 'react'

// Mock notifications data
const initialNotifications = [
  {
    id: '1',
    type: 'order_update',
    title_en: 'Order Delivered',
    title_ar: 'تم توصيل الطلب',
    message_en: 'Your order #ORD-20231121-00001 has been delivered successfully.',
    message_ar: 'تم توصيل طلبك #ORD-20231121-00001 بنجاح.',
    is_read: false,
    created_at: '2023-11-21T11:15:00'
  },
  {
    id: '2',
    type: 'offer',
    title_en: 'New Offer Available',
    title_ar: 'عرض جديد متاح',
    message_en: 'Get 30% OFF on your next order! Use code: SAVE30',
    message_ar: 'احصل على خصم 30% على طلبك القادم! استخدم الكود: SAVE30',
    is_read: false,
    created_at: '2023-11-21T10:00:00'
  },
  {
    id: '3',
    type: 'order_update',
    title_en: 'Order Out for Delivery',
    title_ar: 'الطلب في الطريق للتوصيل',
    message_en: 'Your order #ORD-20231120-00045 is out for delivery. Estimated arrival: 2:45 PM',
    message_ar: 'طلبك #ORD-20231120-00045 في الطريق. الوصول المتوقع: 2:45 مساءً',
    is_read: true,
    created_at: '2023-11-20T14:30:00'
  },
  {
    id: '4',
    type: 'general',
    title_en: 'Welcome to حلو ومالح!',
    title_ar: 'مرحباً بك في حلو ومالح!',
    message_en: 'Thank you for joining us. Enjoy delicious food delivered to your doorstep.',
    message_ar: 'شكراً لانضمامك إلينا. استمتع بالطعام اللذيذ الذي يصلك إلى باب منزلك.',
    is_read: true,
    created_at: '2023-11-19T09:00:00'
  },
]

const notificationIcons = {
  order_update: Package,
  offer: Tag,
  general: Info,
}

const notificationColors = {
  order_update: 'bg-blue-50 text-blue-500',
  offer: 'bg-orange-50 text-orange-500',
  general: 'bg-gray-50 text-gray-500',
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const unreadCount = notifications.filter(n => !n.is_read).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, is_read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, is_read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center space-x-2">
              <Bell className="w-8 h-8 text-orange-500" />
              <span>Notifications</span>
            </h1>
            {unreadCount > 0 && (
              <p className="text-gray-600 mt-1">{unreadCount} unread notification{unreadCount > 1 ? 's' : ''}</p>
            )}
          </div>
          {notifications.length > 0 && (
            <div className="flex space-x-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                >
                  Mark all as read
                </button>
              )}
              <button
                onClick={clearAll}
                className="text-sm text-red-500 hover:text-red-600 font-medium"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Bell className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No notifications</h2>
            <p className="text-gray-600">You're all caught up! Check back later for updates.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = notificationIcons[notification.type as keyof typeof notificationIcons]
              const colorClass = notificationColors[notification.type as keyof typeof notificationColors]

              return (
                <div
                  key={notification.id}
                  className={`bg-white rounded-lg shadow-sm p-4 transition hover:shadow-md ${
                    !notification.is_read ? 'border-l-4 border-orange-500' : ''
                  }`}
                  onClick={() => !notification.is_read && markAsRead(notification.id)}
                >
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-gray-900">{notification.title_en}</h3>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteNotification(notification.id)
                          }}
                          className="text-gray-400 hover:text-gray-600 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 mb-1 font-arabic">{notification.title_ar}</p>
                      <p className="text-sm text-gray-700 mb-2">{notification.message_en}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-400">
                          {new Date(notification.created_at).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                        {!notification.is_read && (
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-medium">
                            New
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
