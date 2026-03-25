# ZENVOR - Premium Clothing Store

A complete full-stack e-commerce application built with Next.js for a premium clothing brand called Zenvor.

## 🎯 Features

### 1. **Landing Page**
- Clean, professional design
- Hero section showcasing the brand
- Grid display of all available products
- Premium aesthetic with minimal, elegant styling

### 2. **Product Catalog**
- CSV-based product database
- Product cards with pricing, stock status, and descriptions
- Responsive grid layout
- Easy navigation and browsing

### 3. **Product Details Page**
- Full product information display
- **Size Selection**: XS to XXL available for each product
- **Color Selection**: Multiple color options per product
- **Quantity Selector**: Add desired quantity to cart
- Real-time validation
- Add to Cart functionality

### 4. **Shopping Cart**
- View all selected items
- Update quantities or remove items
- Calculate total price
- Cart persistence using localStorage
- Cart item counter in navigation

### 5. **Authentication System**
- **Signup/Login Page** (Inspired by Google's design)
- Step-by-step authentication flow:
  1. Email entry
  2. Password entry (with validation)
  3. Confirmation for signup vs login
- User validation and duplicate email prevention
- Persistent user session via localStorage
- CSV-based user database

### 6. **Checkout Process**
- Order summary with all items
- User email display
- **Payment Methods**:
  - Cash on Delivery (COD)
  - Bank Transfer
- Order placement with confirmation
- Order stored in CSV database
- Success confirmation with order details

## 📁 Project Structure

```
zenvor-2/
├── public/
│   └── data/
│       ├── products.csv      # Product inventory
│       ├── users.csv          # User accounts
│       └── orders.csv         # Order history
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── products/
│   │   │   │   ├── route.js   # Get all products
│   │   │   │   └── [id]/
│   │   │   │       └── route.js # Get single product
│   │   │   ├── auth/
│   │   │   │   ├── signup/route.js  # User registration
│   │   │   │   └── login/route.js   # User authentication
│   │   │   └── orders/route.js      # Place orders
│   │   ├── product/
│   │   │   └── [id]/page.js    # Product detail page
│   │   ├── cart/page.js         # Shopping cart page
│   │   ├── checkout/page.js     # Checkout page
│   │   ├── auth/page.js         # Auth page (signup/login)
│   │   ├── page.js              # Landing page
│   │   ├── layout.js            # Root layout
│   │   └── globals.css
│   ├── components/
│   │   ├── Navigation.jsx       # Header/navbar with cart counter
│   │   ├── ProductCard.jsx      # Product card component
│   │   └── ProductSelector.jsx  # Size/color/qty selector
│   └── lib/
│       └── csvHandler.js        # CSV file management utilities
└── package.json
```

## 🗄️ Database Structure

### Products CSV (products.csv)
- ID, Name, Description, Price, Image, Sizes, Colors, Stock
- 6 premium shirt products pre-loaded
- Each product includes available sizes and colors

### Users CSV (users.csv)
- ID, Email, Password, Created_at
- Dynamically populated on signup
- Used for login authentication

### Orders CSV (orders.csv)
- ID, User_Email, Items (JSON), Total_Price, Payment_Method, Status, Created_at
- Stores all completed orders
- Indexed by user email for order tracking

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd zenvor-2
```

2. Dependencies are already installed. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000 (or http://localhost:3001 if port 3000 is in use)
```

## 📋 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/[id]` - Get product by ID

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Authenticate user

### Orders
- `POST /api/orders` - Place new order

## 💻 How to Use the Application

### 1. Landing Page
- Start at the home page to see all available products
- Browse the premium collection

### 2. Select a Product
- Click on any product card to view details
- Select desired size and color
- Choose quantity
- Click "ADD TO CART"

### 3. View Cart
- Click the Cart button in navigation
- See all selected items with prices
- Adjust quantities or remove items
- Proceed to checkout (login required)

### 4. User Authentication
- First time users see an auth modal
- Enter email address (step 1)
- System checks if account exists
- If new: Create password for signup
- If existing: Enter password for login
- Account saved to CSV database

### 5. Checkout
- Review order summary
- Select payment method:
  - **COD**: Pay on delivery
  - **Bank Transfer**: Direct bank payment
- Click "Place Order"
- See order confirmation with:
  - Order ID
  - Email
  - Total amount
  - Payment method
  - Status

### 6. Data Persistence
- Cart saved to browser's localStorage
- User session persists across page refreshes
- All orders stored in CSV database

## 🎨 Design Features

- **Clean & Professional**: Minimalist design with black and white color scheme
- **Responsive**: Works on desktop and mobile devices
- **User-Friendly**: Intuitive navigation and checkout flow
- **Accessible**: Clear labeling and error messages

## 📦 Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: CSV files (public/data/)
- **Storage**: localStorage for client-side state
- **Styling**: Tailwind CSS

## 🔐 Security Notes

- Passwords stored in plaintext CSV (for demo purposes only)
- In production, implement proper password hashing and encryption
- Use secure authentication methods (OAuth, JWT tokens)
- Implement proper database solutions (PostgreSQL, MongoDB, etc.)

## 🛠️ Development

### Build for Production
```bash
npm run build
npm run start
```

### Run Linter
```bash
npm run lint
```

## 📝 Notes

- All product images use placeholder text
- CSV files are rewritten on each data addition (not optimized for high volume)
- Suitable for learning and demonstration purposes
- For production, consider database migration and security enhancements

## 🎯 Next Steps for Enhancement

1. Add product image uploads
2. Implement real payment gateway integration
3. Add order tracking system
4. Implement proper user authentication (JWT, OAuth)
5. Add product review and rating system
6. Implement admin dashboard for inventory management
7. Add email notifications
8. Implement proper database (PostgreSQL, MongoDB)

## 📞 Support

For any issues or questions, refer to the Next.js documentation:
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Zenvor** - Premium Clothing, Delivered with Care.
