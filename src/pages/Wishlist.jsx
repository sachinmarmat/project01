import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-luxury flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-24 w-24 text-luxury-400 mx-auto mb-6" />
          <h2 className="text-3xl font-playfair font-bold text-luxury-900 mb-4">
            Your wishlist is empty
          </h2>
          <p className="text-xl text-luxury-600 mb-8">
            Start adding items to your wishlist
          </p>
          <Link to="/shop" className="btn-primary text-lg px-8 py-4">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-luxury">
      <div className="container-custom section-padding">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-playfair font-bold text-luxury-900 mb-4">
            My Wishlist
          </h1>
          <p className="text-xl text-luxury-600">
            Your favorite luxury items
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlist.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="p-2 bg-white rounded-full shadow-lg hover:bg-rose-50 text-rose-500 transition-colors duration-200"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-luxury-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-luxury-600 mb-4">{product.brand}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-luxury-900">${product.price}</span>
                </div>
                <button
                  onClick={() => addToCart(product, 1)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Wishlist 