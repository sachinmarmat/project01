import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  Search,
  ChevronDown
} from 'lucide-react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const { getCartCount } = useCart()
  const { getWishlistCount } = useWishlist()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setIsProfileOpen(false)
    navigate('/')
  }

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-playfair font-bold text-luxury-900"
            >
              LUXURY
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-luxury-700 hover:text-luxury-900 font-medium transition-colors duration-200"
            >
              Home
            </Link>
            <div className="relative group">
              <button className="flex items-center text-luxury-700 hover:text-luxury-900 font-medium transition-colors duration-200">
                Shop
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <Link to="/shop" className="block px-4 py-2 text-luxury-700 hover:bg-luxury-50">All Products</Link>
                  <Link to="/shop?category=Dresses" className="block px-4 py-2 text-luxury-700 hover:bg-luxury-50">Dresses</Link>
                  <Link to="/shop?category=Outerwear" className="block px-4 py-2 text-luxury-700 hover:bg-luxury-50">Outerwear</Link>
                  <Link to="/shop?category=Accessories" className="block px-4 py-2 text-luxury-700 hover:bg-luxury-50">Accessories</Link>
                </div>
              </div>
            </div>
            <Link 
              to="/about" 
              className="text-luxury-700 hover:text-luxury-900 font-medium transition-colors duration-200"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-luxury-700 hover:text-luxury-900 font-medium transition-colors duration-200"
            >
              Contact
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for luxury items..."
                className="w-full pl-10 pr-4 py-2 border border-luxury-300 rounded-full focus:outline-none focus:ring-2 focus:ring-luxury-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-luxury-400" />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-luxury-700 hover:text-luxury-900 transition-colors duration-200">
              <Heart className="h-6 w-6" />
              {getWishlistCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getWishlistCount()}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-luxury-700 hover:text-luxury-900 transition-colors duration-200">
              <ShoppingBag className="h-6 w-6" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-2 text-luxury-700 hover:text-luxury-900 transition-colors duration-200"
                >
                  <User className="h-6 w-6" />
                  <span className="hidden sm:block text-sm font-medium">{user?.name}</span>
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50"
                    >
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-luxury-700 hover:bg-luxury-50"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        Profile
                      </Link>
                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="block px-4 py-2 text-luxury-700 hover:bg-luxury-50"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Admin Panel
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-luxury-700 hover:bg-luxury-50"
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link to="/login" className="btn-secondary text-sm px-4 py-2">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm px-4 py-2">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-luxury-700 hover:text-luxury-900 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden border-t border-luxury-200"
            >
              <div className="py-4 space-y-4">
                {/* Mobile Search */}
                <div className="px-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search for luxury items..."
                      className="w-full pl-10 pr-4 py-2 border border-luxury-300 rounded-full focus:outline-none focus:ring-2 focus:ring-luxury-500 focus:border-transparent"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-luxury-400" />
                  </div>
                </div>

                {/* Mobile Navigation Links */}
                <div className="px-4 space-y-2">
                  <Link
                    to="/"
                    className="block py-2 text-luxury-700 hover:text-luxury-900 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    to="/shop"
                    className="block py-2 text-luxury-700 hover:text-luxury-900 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Shop
                  </Link>
                  <Link
                    to="/about"
                    className="block py-2 text-luxury-700 hover:text-luxury-900 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    className="block py-2 text-luxury-700 hover:text-luxury-900 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </div>

                {/* Mobile Auth Buttons */}
                {!isAuthenticated && (
                  <div className="px-4 space-y-2">
                    <Link
                      to="/login"
                      className="block w-full text-center py-2 border border-luxury-900 text-luxury-900 rounded-md font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="block w-full text-center py-2 bg-luxury-900 text-white rounded-md font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar 