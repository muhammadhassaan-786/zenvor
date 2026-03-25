# ZENVOR - Quick Start Guide

## ✅ Setup Complete!

Your Zenvor e-commerce application is fully built and running. The development server is active on **http://localhost:3001** (or http://localhost:3000 if available).

## 🎮 Quick Test Flow

Follow this flow to test all features:

### 1. **Browse Products** (Landing Page)
- URL: `http://localhost:3001`
- See all 6 premium shirt products
- Click any product to view details

### 2. **Select a Product**
- Click on a product card (e.g., "Premium Cotton Shirt")
- You'll see the product detail page
- **Try these actions:**
  - Select a SIZE (XS, S, M, L, XL, XXL)
  - Select a COLOR (various colors available)
  - Choose QUANTITY
  - Click "ADD TO CART"

### 3. **View Cart**
- Click "Cart" in the top navigation
- See your selected items
- You can:
  - Increase/decrease quantity with +/- buttons
  - Click "Remove" to delete items
  - See the total price

### 4. **Sign Up / Login** (First Time Users)
- On the cart page, click "Sign Up / Log In to Checkout"
- This opens the authentication page
- **Test Signup:**
  - Enter email: `test@example.com`
  - You'll be guided to create a password
  - Enter password (minimum 6 characters)
  - Confirm password
  - Click "Create Account"
- **To test Login:**
  - Use the same email and password from signup

### 5. **Proceed to Checkout**
- After authentication, you'll go to the checkout page
- See order summary with all items
- Select payment method:
  - **COD (Cash on Delivery)** - Pay when you receive
  - **Bank Transfer** - Direct bank payment
- Click "Place Order - $[amount]"

### 6. **Order Confirmation**
- See the success page with:
  - Green checkmark ✓
  - Order ID (stored in CSV)
  - Email confirmation
  - Total amount
  - Payment method
  - Redirects to home in 5 seconds

## 📊 Test Data

### Pre-loaded Products (6 items):
1. **Premium Cotton Shirt** - $49.99
2. **Luxury Silk Blend** - $79.99
3. **Minimalist Oxford** - $59.99
4. **Urban Casual Tee** - $44.99
5. **Premium Linen Shirt** - $69.99
6. **Designer Formal Shirt** - $89.99

### Test Credentials (from signup):
- **Email**: test@example.com (or any email)
- **Password**: password123 (or any 6+ character password)

## 🔍 Data Storage Locations

All data is stored in CSV files at: `public/data/`

1. **products.csv** - Product catalog
2. **users.csv** - User accounts (created on signup)
3. **orders.csv** - Order history (created on order placement)

You can manually view/edit these files or they'll be auto-updated by the application.

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📝 File Structure Summary

```
src/
├── app/
│   ├── page.js                    # Landing page (products grid)
│   ├── layout.js                  # Root layout with Navigation
│   ├── product/[id]/page.js       # Product detail page
│   ├── cart/page.js               # Shopping cart
│   ├── auth/page.js               # Sign up / Login (Google-like)
│   ├── checkout/page.js           # Checkout & order placement
│   └── api/
│       ├── products/route.js      # Get all products
│       ├── products/[id]/route.js # Get single product
│       ├── auth/signup/route.js   # Create user account
│       ├── auth/login/route.js    # Authenticate user
│       └── orders/route.js        # Place order
├── components/
│   ├── Navigation.jsx             # Header with cart counter
│   ├── ProductCard.jsx            # Product card display
│   └── ProductSelector.jsx        # Size/Color/Qty selector
└── lib/
    └── csvHandler.js              # CSV file utilities
```

## 🎯 Key Features Implemented

✅ Clean, professional landing page  
✅ Product catalog from CSV  
✅ Product detail pages with size/color selection  
✅ Shopping cart with localStorage persistence  
✅ Google-like authentication flow  
✅ User signup/login with CSV storage  
✅ Checkout page with payment method selection  
✅ Order placement and confirmation  
✅ Responsive design with Tailwind CSS  
✅ Navigation bar with cart counter  

## 🚨 Troubleshooting

### Port Already in Use?
The server automatically uses port 3001 if 3000 is busy. Check terminal output for the actual port.

### Products Not Loading?
- Ensure `public/data/products.csv` exists
- Restart the development server
- Check browser console for errors

### Cart Not Persisting?
- Make sure localStorage is enabled in your browser
- Check Application tab in DevTools → Storage → Local Storage

### Authentication Not Working?
- Ensure `public/data/users.csv` exists
- Check that email format is valid (name@domain.com)
- Passwords must be at least 6 characters

## 🎓 Learning Points

This application demonstrates:
- Next.js App Router
- API Routes
- Form handling and validation
- localStorage usage
- CSV file operations
- Responsive React components
- Tailwind CSS styling
- Client-side state management

## 📞 Next Steps

1. **Customize Products**: Edit `public/data/products.csv`
2. **Add Images**: Update product image paths in CSV
3. **Modify Styling**: Edit CSS in components or add Tailwind classes
4. **Enhance Features**: Add order history, comments, ratings, etc.
5. **Deploy**: Push to Vercel for production

---

**Enjoy your ZENVOR e-commerce application!** 🛍️
