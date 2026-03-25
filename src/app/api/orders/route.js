import { NextResponse } from 'next/server';
import { addOrder } from '@/lib/csvHandler';

export async function POST(request) {
  try {
    const { userEmail, items, totalPrice, paymentMethod } = await request.json();

    if (!userEmail || !items || !totalPrice || !paymentMethod) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const order = addOrder(userEmail, items, totalPrice, paymentMethod);
    
    return NextResponse.json({
      message: 'Order placed successfully',
      order: {
        id: order.id,
        userEmail: order.user_email,
        items: JSON.parse(order.items),
        totalPrice: order.total_price,
        paymentMethod: order.payment_method,
        status: order.status,
        created_at: order.created_at
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to place order', details: error.message },
      { status: 500 }
    );
  }
}
