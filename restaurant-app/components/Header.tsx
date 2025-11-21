'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingCart, User, Bell, Menu, Search } from 'lucide-react'
import { useCart } from '@/lib/store/cart'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const itemCount = useCart((state) => state.getItemCount())
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              حلو ومالح
            </div>
            <div className="text-sm text-gray-600">Sweet & Salty</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`hover:text-orange-500 transition ${
                pathname === '/' ? 'text-orange-500 font-semibold' : 'text-gray-700'
              }`}
            >
              Home
            </Link>
            <Link
              href="/menu"
              className={`hover:text-orange-500 transition ${
                pathname === '/menu' ? 'text-orange-500 font-semibold' : 'text-gray-700'
              }`}
            >
              Menu
            </Link>
            <Link
              href="/offers"
              className={`hover:text-orange-500 transition ${
                pathname === '/offers' ? 'text-orange-500 font-semibold' : 'text-gray-700'
              }`}
            >
              Offers
            </Link>
            <Link
              href="/orders"
              className={`hover:text-orange-500 transition ${
                pathname === '/orders' ? 'text-orange-500 font-semibold' : 'text-gray-700'
              }`}
            >
              My Orders
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Search className="w-5 h-5 text-gray-700" />
            </button>

            <Link href="/notifications" className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <Bell className="w-5 h-5 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Link>

            <Link href="/cart" className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-full transition">
              <User className="w-5 h-5 text-gray-700" />
            </Link>

            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 border-t">
            <Link
              href="/"
              className="block px-4 py-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/menu"
              className="block px-4 py-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Menu
            </Link>
            <Link
              href="/offers"
              className="block px-4 py-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Offers
            </Link>
            <Link
              href="/orders"
              className="block px-4 py-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              My Orders
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
