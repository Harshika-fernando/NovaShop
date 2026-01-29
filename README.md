# NovaStore - Elegant E-Commerce Website

A modern, elegant e-commerce platform built with React, Vite, and Tailwind CSS. NovaStore showcases a premium product shopping experience with a sophisticated dark-light color scheme.

## 🎨 Design Features

- **Elegant Color Scheme**: Sophisticated purple/indigo gradients with dark accents
- **Responsive Design**: Mobile-first approach with full desktop support
- **Modern UI Components**: Reusable, well-designed product cards and layouts
- **Smooth Animations**: Subtle transitions and hover effects
- **Professional Typography**: Clean, modern fonts with proper hierarchy

## 📦 Tech Stack

- **Frontend**: React 18.3
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM 6.20
- **Icons**: React Feather
- **Package Manager**: npm/yarn

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd NovaShop
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📁 Project Structure

```
NovaShop/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Footer.jsx          # Footer with links and newsletter
│   │   └── ProductCard.jsx     # Reusable product card component
│   ├── pages/
│   │   ├── Home.jsx            # Landing page with hero section
│   │   ├── Shop.jsx            # Product listing with filters
│   │   ├── Cart.jsx            # Shopping cart
│   │   ├── Contact.jsx         # Contact form and info
│   │   └── About.jsx           # Company information
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # React DOM render
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML entry point
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── package.json               # Project dependencies
```

## 📄 Available Pages

- **Home** (`/`) - Landing page with hero section, featured products, and promotions
- **Shop** (`/shop`) - Product listing with filters, sorting, and pagination
- **Cart** (`/cart`) - Shopping cart with order summary
- **About** (`/about`) - Company information and team
- **Contact** (`/contact`) - Contact form and FAQ
- **Categories** (`/categories`) - Product categories
- **Wishlist** (`/wishlist`) - Saved items (coming soon)
- **Account** (`/account`) - User account (coming soon)

## 🎯 Color Scheme

### Primary Colors
- **Purple 600**: `#9333ea` - Main accent color
- **Purple 700**: `#7e22ce` - Darker accent
- **Indigo 700**: `#4f46e5` - Secondary accent

### Neutral Colors
- **Gray 900**: `#111827` - Dark text
- **Gray 700**: `#374151` - Secondary text
- **Gray 50**: `#f9fafb` - Light backgrounds

### Accent Colors
- **Red**: `#ef4444` - Discounts/alerts
- **Emerald**: `#10b981` - Success states

## 🛠️ Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Code Linting
```bash
npm run lint
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: {
    600: '#9333ea',  // Your color here
    700: '#7e22ce',
  },
  // ... more colors
}
```

### Fonts
The project uses 'Inter' font family from Google Fonts. Change in `index.css` or `tailwind.config.js`.

### Components
All reusable components are in the `src/components/` folder. Create new components and import them as needed.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚧 Future Pages to Add

- Product Details Page
- Checkout Page
- Payment Processing
- User Authentication
- Order Tracking
- Reviews & Ratings
- Product Comparison
- Advanced Search

## 📝 Features to Implement

- [ ] Shopping cart functionality
- [ ] Wishlist management
- [ ] User authentication
- [ ] Product filtering and search
- [ ] Payment gateway integration
- [ ] Order management
- [ ] Admin dashboard
- [ ] Product recommendations
- [ ] Customer reviews
- [ ] Inventory management

## 🤝 Contributing

Feel free to modify and extend this project with your own features and customizations.

## 📄 License

This project is open source and available for personal and commercial use.

## 📞 Support

For support, contact us at support@novastore.com or visit our contact page.

---

**Happy Coding! 🎉** Build something amazing with NovaStore!
