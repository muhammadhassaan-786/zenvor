import { NextResponse } from 'next/server';
import { getProductById, updateProductStock } from '@/lib/csvHandler';

export async function POST(request) {
  try {
    const { products } = await request.json();

    if (!products || !Array.isArray(products)) {
      return NextResponse.json(
        { error: 'Invalid products format' },
        { status: 400 }
      );
    }

    // Validate inventory for all items
    const invalidItems = [];
    for (const item of products) {
      const product = getProductById(item.id);
      if (!product) {
        invalidItems.push({ id: item.id, reason: 'Product not found' });
        continue;
      }

      const availableStock = parseInt(product.stock) || 0;
      const requestedQuantity = parseInt(item.quantity) || 0;

      if (requestedQuantity > availableStock) {
        invalidItems.push({
          id: item.id,
          name: product.name,
          available: availableStock,
          requested: requestedQuantity,
          reason: `Only ${availableStock} items available`
        });
      }
    }

    if (invalidItems.length > 0) {
      return NextResponse.json({
        error: 'Insufficient inventory',
        invalidItems,
        canProceed: false
      }, { status: 400 });
    }

    // All items are valid
    return NextResponse.json({
      message: 'All items in stock',
      canProceed: true,
      products: products.map(item => {
        const product = getProductById(item.id);
        return {
          ...item,
          name: product.name,
          price: product.sale_price || product.regular_price
        };
      })
    });
  } catch (error) {
    console.error('Cart validation error:', error);
    return NextResponse.json(
      { error: 'Failed to validate cart' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const { products } = await request.json();

    if (!products || !Array.isArray(products)) {
      return NextResponse.json(
        { error: 'Invalid products format' },
        { status: 400 }
      );
    }

    // Update stock for all items
    for (const item of products) {
      const quantity = parseInt(item.quantity) || 0;
      if (quantity > 0) {
        updateProductStock(item.id, quantity);
      }
    }

    return NextResponse.json({
      message: 'Stock updated successfully',
      updatedItems: products.length
    });
  } catch (error) {
    console.error('Stock update error:', error);
    return NextResponse.json(
      { error: 'Failed to update stock' },
      { status: 500 }
    );
  }
}
