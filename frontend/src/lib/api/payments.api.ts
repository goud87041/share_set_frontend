import apiClient from './client';

export type PaymentMethodType = 'upi_intent' | 'upi_collect' | 'upi_qr';

export interface CreateOrderPayload {
  booking_id: string;
  payment_method: PaymentMethodType;
  vpa?: string;
}

export interface OrderResponse {
  id: string;
  order_id: string;
  booking_id: string;
  amount: number;
  currency: string;
  payment_method: PaymentMethodType;
  status: 'created' | 'pending' | 'captured' | 'failed';
  intent_url?: string;
  qr_string?: string;
  vpa?: string;
  created_at: string;
}

export interface PaymentStatusResponse {
  payment_id: string;
  order_id: string;
  status: 'pending' | 'captured' | 'failed' | 'refunded';
  amount: number;
  method?: string;
  settlement_status?: 'escrow_held' | 'released' | 'refunded';
  updated_at: string;
}

export async function createOrder(payload: CreateOrderPayload): Promise<OrderResponse> {
  const res = await apiClient.post<OrderResponse>('/payments/create-order', payload);
  return res.data;
}

export async function getPaymentStatus(paymentId: string): Promise<PaymentStatusResponse> {
  const res = await apiClient.get<PaymentStatusResponse>(`/payments/${paymentId}/status`);
  return res.data;
}

export async function verifyPayment(payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<{ verified: boolean; message: string }> {
  const res = await apiClient.post<{ verified: boolean; message: string }>(
    '/payments/verify',
    payload
  );
  return res.data;
}
