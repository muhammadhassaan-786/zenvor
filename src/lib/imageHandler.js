// Available product images - these cycle through all products
const PRODUCT_IMAGES = [
  '/images/image.png',
  '/images/image2.png',
  '/images/image3.png',
  '/images/image4.png'
];

/**
 * Get a cycling image path based on product ID
 * If product has an image field, use that; otherwise cycle through default images
 * @param {string | number} productId - The product ID
 * @param {string} productImage - Optional product image field from the database
 * @returns {string} The image path
 */
export function getProductImage(productId, productImage) {
  // If product has a specific image, try to use it
  if (productImage && productImage.trim()) {
    // Check if it already includes /images/ prefix
    if (productImage.includes('/images/')) {
      return productImage;
    }
    return `/images/${productImage}`;
  }

  // Otherwise, cycle through available images based on product ID
  const imageIndex = (parseInt(productId) - 1) % PRODUCT_IMAGES.length;
  return PRODUCT_IMAGES[imageIndex];
}
