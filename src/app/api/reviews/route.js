import { NextResponse } from 'next/server';
import { getReviewsByProductId, addReview } from '@/lib/csvHandler';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const reviews = getReviewsByProductId(productId);
    return NextResponse.json(reviews);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { productId, userId, rating, comment, name, email } = await request.json();

    if (!productId || !rating || !name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const review = addReview(productId, userId || 'guest', rating, comment || '', name, email);
    return NextResponse.json({
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add review' },
      { status: 500 }
    );
  }
}
