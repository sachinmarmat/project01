import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-luxury flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-24 w-24 text-luxury-400 mx-auto mb-6" />
          <h2 className="text-3xl font-playfair font-bold text-luxury-900 mb-4">
            Your cart is empty
          </h2>
          <p className="text-xl text-luxury-600 mb-8">
            Start shopping to add items to your cart
          </p>
          <Link to="/shop" className="btn-primary text-lg px-8 py-4">
            Continue Shopping
            <ArrowRight className="ml-2 h-5 w-5" />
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
            Shopping Cart
          </h1>
          <p className="text-xl text-luxury-600">
            Review your items and proceed to checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-lg p-6"
                >
                  <div className="flex items-center space-x-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-luxury-900 mb-2">
                        {item.name}
                      </h3>
                      <div className="text-sm text-luxury-600 space-y-1">
                        <p>Brand: {item.brand}</p>
                        {item.selectedColor && <p>Color: {item.selectedColor}</p>}
                        {item.selectedSize && <p>Size: {item.selectedSize}</p>}
                      </div>
                    </div>

                    {/* Price and Quantity */}
                    <div className="flex flex-col items-end space-y-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-luxury-900">
                          ${item.price}
                        </p>
                        {item.originalPrice > item.price && (
                          <p className="text-sm text-luxury-500 line-through">
                            ${item.originalPrice}
                          </p>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                          className="w-8 h-8 rounded-full border-2 border-luxury-300 flex items-center justify-center hover:border-luxury-400 transition-colors duration-200"
                        >
                          -
                        </button>
                        <span className="w-12 text-center font-semibold text-luxury-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                          className="w-8 h-8 rounded-full border-2 border-luxury-300 flex items-center justify-center hover:border-luxury-400 transition-colors duration-200"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                        className="text-rose-500 hover:text-rose-700 transition-colors duration-200"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Clear Cart Button */}
            <div className="text-center">
              <button
                onClick={clearCart}
                className="btn-secondary text-rose-600 border-rose-600 hover:bg-rose-600 hover:text-white"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-lg shadow-lg p-6 sticky top-24"
            >
              <h3 className="text-2xl font-playfair font-bold text-luxury-900 mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-luxury-600">
                  <span>Subtotal ({cart.reduce((total, item) => total + item.quantity, 0)} items)</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-luxury-600">
                  <span>Shipping</span>
                  <span className="text-gold-600">Free</span>
                </div>
                <div className="flex justify-between text-luxury-600">
                  <span>Tax</span>
                  <span>${(getCartTotal() * 0.08).toFixed(2)}</span>
                </div>
                <div className="border-t border-luxury-200 pt-4">
                  <div className="flex justify-between text-xl font-bold text-luxury-900">
                    <span>Total</span>
                    <span>${(getCartTotal() * 1.08).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full btn-primary text-lg py-4 mb-4">
                Proceed to Checkout
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>

              <Link to="/shop" className="w-full btn-secondary text-center text-lg py-4">
                Continue Shopping
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart 