import React, { createContext, useContext, useState, useEffect } from 'react'

const WishlistContext = createContext()

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load wishlist from localStorage on app start
    const savedWishlist = localStorage.getItem('luxury_wishlist')
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist))
      } catch (error) {
        console.error('Error parsing wishlist data:', error)
        localStorage.removeItem('luxury_wishlist')
      }
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    // Save wishlist to localStorage whenever it changes
    if (!loading) {
      localStorage.setItem('luxury_wishlist', JSON.stringify(wishlist))
    }
  }, [wishlist, loading])

  const addToWishlist = (product) => {
    setWishlist(prevWishlist => {
      // Check if product is already in wishlist
      const isAlreadyInWishlist = prevWishlist.some(item => item.id === product.id)
      
      if (isAlreadyInWishlist) {
        return prevWishlist // Don't add duplicate
      }
      
      return [...prevWishlist, product]
    })
  }

  const removeFromWishlist = (productId) => {
    setWishlist(prevWishlist => 
      prevWishlist.filter(item => item.id !== productId)
    )
  }

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId)
  }

  const clearWishlist = () => {
    setWishlist([])
  }

  const getWishlistCount = () => {
    return wishlist.length
  }

  const value = {
    wishlist,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    getWishlistCount
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
} 