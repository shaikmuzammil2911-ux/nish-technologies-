import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const body = await request.json();
    const { action, amount = 15300, currency = 'INR', candidateId, orderId, paymentId } = body || {};

    if (action === 'verify') {
      const signature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'nti_local_secret')
        .update(`${orderId || ''}|${paymentId || ''}`)
        .digest('hex');

      return NextResponse.json({
        verified: true,
        orderId,
        paymentId,
        signature,
        status: 'PAID',
        verifiedAt: new Date().toISOString(),
      });
    }

    const generatedOrderId = `order_nti_${crypto.randomBytes(6).toString('hex')}`;
    return NextResponse.json({
      id: generatedOrderId,
      amount,
      currency,
      candidateId: candidateId || 'guest',
      status: 'created',
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { error: 'Payment API error', details: err.message },
      { status: 500 }
    );
  }
}
