# Luxury Clothing Website

A modern, responsive e-commerce website built with React, Tailwind CSS, and Framer Motion for luxury fashion items.

## Features

- 🛍️ **Product Catalog**: Browse products by category, brand, and price
- 🔍 **Advanced Search**: Search products with filters and sorting
- 🛒 **Shopping Cart**: Add/remove items, update quantities
- ❤️ **Wishlist**: Save favorite products for later
- 👤 **User Authentication**: Login, register, and profile management
- 👑 **Admin Panel**: Manage products, orders, and users
- 📱 **Responsive Design**: Works perfectly on all devices
- ✨ **Smooth Animations**: Beautiful transitions with Framer Motion
- 🎨 **Luxury Design**: Premium color scheme and typography

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd my-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Project Structure

```
my-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx      # Main navigation
│   │   └── Footer.jsx      # Site footer
│   ├── context/            # React Context providers
│   │   ├── AuthContext.jsx # Authentication state
│   │   ├── CartContext.jsx # Shopping cart state
│   │   └── WishlistContext.jsx # Wishlist state
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Landing page
│   │   ├── Shop.jsx        # Product catalog
│   │   ├── ProductDetails.jsx # Single product view
│   │   ├── Cart.jsx        # Shopping cart
│   │   ├── Wishlist.jsx    # User wishlist
│   │   ├── Login.jsx       # User login
│   │   ├── Register.jsx    # User registration
│   │   ├── Profile.jsx     # User profile
│   │   └── Admin.jsx       # Admin dashboard
│   ├── utils/              # Utility functions
│   │   └── api.js          # API configuration and mock data
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles and Tailwind imports
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── vite.config.js          # Vite build configuration
└── README.md               # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Demo Credentials

### Customer Account
- **Email**: demo@luxury.com
- **Password**: password123

### Admin Account
- **Email**: admin@luxury.com
- **Password**: admin123

## Customization

### Colors
The website uses a custom luxury color palette defined in `tailwind.config.js`:

- **Luxury**: Gray scale (50-950)
- **Gold**: Warm accent colors
- **Rose**: Pink/red accent colors

### Typography
Custom fonts are configured:
- **Playfair Display**: Headings and titles
- **Inter**: Body text and UI elements
- **Cormorant Garamond**: Elegant text elements

### Animations
Custom animations and keyframes are defined for:
- Fade in/out effects
- Slide animations
- Scale effects
- Floating animations

## Features in Detail

### Product Management
- Product catalog with categories and brands
- Advanced filtering and search
- Product details with image galleries
- Color and size selection
- Price comparison (original vs. sale)

### Shopping Experience
- Add products to cart with variants
- Update quantities and remove items
- Wishlist functionality
- Responsive product grid
- Smooth transitions and animations

### User Management
- User registration and login
- Profile management
- Role-based access control
- Admin dashboard for administrators

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

---

**Built with ❤️ using modern web technologies** 