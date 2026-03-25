import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'public/data');

// Parse CSV string to array of objects
export function parseCSV(csvContent, headers) {
  const lines = csvContent.trim().split('\n');
  if (lines.length <= 1) return [];
  
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj = {};
    headers.forEach((header, index) => {
      obj[header] = values[index]?.trim() || '';
    });
    return obj;
  });
}

// Convert array of objects to CSV string
export function toCSV(data, headers) {
  const lines = [headers.join(',')];
  data.forEach(row => {
    const values = headers.map(header => {
      let value = row[header] || '';
      if (typeof value === 'string' && value.includes(',')) {
        value = `"${value}"`;
      }
      return value;
    });
    lines.push(values.join(','));
  });
  return lines.join('\n');
}

// Read CSV file
export function readCSV(filename, headers) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return parseCSV(content, headers);
  } catch (error) {
    return [];
  }
}

// Write CSV file
export function writeCSV(filename, data, headers) {
  const filePath = path.join(DATA_DIR, filename);
  const csv = toCSV(data, headers);
  fs.writeFileSync(filePath, csv);
}

// Get all products
export function getProducts() {
  const headers = ['id', 'name', 'description', 'price', 'image', 'sizes', 'colors', 'stock'];
  return readCSV('products.csv', headers);
}

// Get product by ID
export function getProductById(id) {
  const products = getProducts();
  return products.find(p => p.id === String(id));
}

// Update product stock
export function updateProductStock(id, quantityToRemove) {
  const headers = ['id', 'name', 'description', 'price', 'image', 'sizes', 'colors', 'stock'];
  const products = getProducts();
  
  const productIndex = products.findIndex(p => p.id === String(id));
  if (productIndex === -1) {
    throw new Error(`Product with id ${id} not found`);
  }
  
  const currentStock = parseInt(products[productIndex].stock) || 0;
  const newStock = Math.max(0, currentStock - parseInt(quantityToRemove));
  products[productIndex].stock = String(newStock);
  
  writeCSV('products.csv', products, headers);
  return products[productIndex];
}

// Get or create users list
export function getUsers() {
  const headers = ['id', 'email', 'password', 'created_at'];
  return readCSV('users.csv', headers);
}

// Add new user
export function addUser(email, password) {
  const headers = ['id', 'email', 'password', 'created_at'];
  const users = getUsers();
  const newId = users.length > 0 ? Math.max(...users.map(u => parseInt(u.id) || 0)) + 1 : 1;
  
  users.push({
    id: String(newId),
    email,
    password,
    created_at: new Date().toISOString()
  });
  
  writeCSV('users.csv', users, headers);
  return users[users.length - 1];
}

// Check if user exists
export function userExists(email) {
  const users = getUsers();
  return users.some(u => u.email === email);
}

// Get user by email and password
export function getUser(email, password) {
  const users = getUsers();
  return users.find(u => u.email === email && u.password === password);
}

// Add order
export function addOrder(userEmail, items, totalPrice, paymentMethod) {
  const headers = ['id', 'user_email', 'items', 'total_price', 'payment_method', 'status', 'created_at'];
  const orders = readCSV('orders.csv', headers);
  const newId = orders.length > 0 ? Math.max(...orders.map(o => parseInt(o.id) || 0)) + 1 : 1;
  
  const order = {
    id: String(newId),
    user_email: userEmail,
    items: JSON.stringify(items),
    total_price: String(totalPrice),
    payment_method: paymentMethod,
    status: 'Confirmed',
    created_at: new Date().toISOString()
  };
  
  orders.push(order);
  writeCSV('orders.csv', orders, headers);
  return order;
}

// Get reviews by product ID
export function getReviewsByProductId(productId) {
  const headers = ['id', 'product_id', 'user_id', 'rating', 'comment', 'name', 'email', 'created_at'];
  const reviews = readCSV('reviews.csv', headers);
  return reviews.filter(r => r.product_id === String(productId));
}

// Add review
export function addReview(productId, userId, rating, comment, name, email) {
  const headers = ['id', 'product_id', 'user_id', 'rating', 'comment', 'name', 'email', 'created_at'];
  const reviews = readCSV('reviews.csv', headers);
  const newId = reviews.length > 0 ? Math.max(...reviews.map(r => parseInt(r.id) || 0)) + 1 : 1;
  
  const review = {
    id: String(newId),
    product_id: String(productId),
    user_id: String(userId),
    rating: String(rating),
    comment: comment || '',
    name,
    email,
    created_at: new Date().toISOString()
  };
  
  reviews.push(review);
  writeCSV('reviews.csv', reviews, headers);
  return review;
}
