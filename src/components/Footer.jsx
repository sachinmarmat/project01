import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-luxury-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-playfair font-bold text-gold-400"
            >
              LUXURY
            </motion.div>
            <p className="text-luxury-300 leading-relaxed">
              Discover the epitome of elegance and sophistication with our curated collection of luxury fashion items.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 bg-luxury-800 rounded-full hover:bg-gold-500 transition-colors duration-200"
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 bg-luxury-800 rounded-full hover:bg-gold-500 transition-colors duration-200"
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 bg-luxury-800 rounded-full hover:bg-gold-500 transition-colors duration-200"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 bg-luxury-800 rounded-full hover:bg-gold-500 transition-colors duration-200"
              >
                <Youtube className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gold-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/shop" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gold-400">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/shop?category=Dresses" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Dresses
                </Link>
              </li>
              <li>
                <Link 
                  to="/shop?category=Outerwear" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Outerwear
                </Link>
              </li>
              <li>
                <Link 
                  to="/shop?category=Accessories" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link 
                  to="/shop?category=Jewelry" 
                  className="text-luxury-300 hover:text-gold-400 transition-colors duration-200"
                >
                  Jewelry
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gold-400">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gold-400" />
                <span className="text-luxury-300">
                  123 Luxury Avenue<br />
                  Fashion District, NY 10001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gold-400" />
                <span className="text-luxury-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gold-400" />
                <span className="text-luxury-300">info@luxury.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-luxury-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-luxury-400 text-sm">
              © {currentYear} Luxury Clothing. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-luxury-400 hover:text-gold-400 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-luxury-400 hover:text-gold-400 transition-colors duration-200">
                Terms of Service
              </Link>
              <Link to="/shipping" className="text-luxury-400 hover:text-gold-400 transition-colors duration-200">
                Shipping Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 