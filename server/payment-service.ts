import Razorpay from 'razorpay';
import crypto from 'crypto';

let razorpayClient: Razorpay | null = null;

const getClient = (): Razorpay => {
  if (razorpayClient) {
    return razorpayClient;
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.warn('Razorpay environment variables are not set. Payment service will not be available.');
    throw new Error('Razorpay credentials are not configured on the server.');
  }

  razorpayClient = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  return razorpayClient;
};

interface PaymentOrderOptions {
  amount: number; // in the smallest currency unit (e.g., paise for INR)
  currency: string;
  receipt: string; // Unique receipt ID
  notes?: Record<string, any>;
}

export class PaymentService {
  static async createOrder(options: PaymentOrderOptions) {
    try {
      const client = getClient();
      const order = await client.orders.create({
        amount: options.amount,
        currency: options.currency,
        receipt: options.receipt,
        notes: options.notes || {},
      });
      return order;
    } catch (error) {
      console.error('Error creating Razorpay order:', error);
      throw new Error('Could not create payment order.');
    }
  }

  static verifyPayment(order_id: string, payment_id: string, signature: string): boolean {
    // Verification doesn't need the client, just the secret
    if (!process.env.RAZORPAY_KEY_SECRET) {
        console.error('Razorpay key secret is not set for verification.');
        return false;
    }
    const body = order_id + "|" + payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    return expectedSignature === signature;
  }
}
