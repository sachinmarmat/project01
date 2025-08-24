import React from 'react'
import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const Admin = () => {
  const { user, isAdmin } = useAuth()

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-gradient-luxury">
      <div className="container-custom section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-playfair font-bold text-luxury-900 mb-4">
            Admin Dashboard
          </h1>
          <p className="text-xl text-luxury-600">
            Welcome back, {user.name}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <h3 className="text-xl font-semibold text-luxury-900 mb-4">Products</h3>
            <p className="text-3xl font-bold text-gold-600 mb-2">24</p>
            <p className="text-luxury-600">Total Products</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <h3 className="text-xl font-semibold text-luxury-900 mb-4">Orders</h3>
            <p className="text-3xl font-bold text-gold-600 mb-2">156</p>
            <p className="text-luxury-600">Total Orders</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <h3 className="text-xl font-semibold text-luxury-900 mb-4">Users</h3>
            <p className="text-3xl font-bold text-gold-600 mb-2">89</p>
            <p className="text-luxury-600">Registered Users</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-white rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-playfair font-bold text-luxury-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="btn-primary text-center py-3">
              Add New Product
            </button>
            <button className="btn-secondary text-center py-3">
              View Orders
            </button>
            <button className="btn-secondary text-center py-3">
              Manage Users
            </button>
            <button className="btn-secondary text-center py-3">
              Analytics
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Admin 