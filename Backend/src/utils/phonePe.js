import { StandardCheckoutPayRequest } from "pg-sdk-node";
import { randomUUID } from "crypto";
import { client } from "./phonePe.config.js";

export const initiatePayment = async (amount, orderId) => {
  if (!amount || isNaN(amount) || amount <= 0) {
    throw new Error("Invalid amount for payment");
  }
  const merchantOrderId = randomUUID();
  // Always include merchantOrderId and orderId in the callback URL
  let redirectUrl = `http://localhost:3000/api/payment/callback?orderId=${orderId || ''}&merchantOrderId=${merchantOrderId}`;

  const request = StandardCheckoutPayRequest.builder()
    .merchantOrderId(merchantOrderId)
    .amount(amount)
    .redirectUrl(redirectUrl)
    .build();

  try {
    const response = await client.pay(request);
    const checkoutPageUrl = response.redirectUrl;
    return { checkoutPageUrl, merchantOrderId };
  } catch (error) {
    console.error("Payment initiation failed:", error);
    throw new Error("Payment initiation failed");
  }
};

export const getOrderStatus = async (merchantOrderId) => {
  if (!merchantOrderId) {
    throw new Error("Merchant Order ID is required to get order status");
  }
  try {
    const response = await client.getOrderStatus(merchantOrderId);
    if (!response || typeof response !== 'object') {
      return {
        merchantOrderId,
        orderId: '',
        state: 'FAILED',
        amount: 0,
        expireAt: null,
        transactionId: '',
        paymentMode: '',
        paymentDetails: [],
      };
    }

    return {
      merchantOrderId: merchantOrderId,
      orderId: response.orderId || '',
      state: response.state || '',
      amount: response.amount || 0,
      expireAt: response.expireAt || null,
      transactionId: response.transactionId || (response.paymentDetails && response.paymentDetails[0]?.transactionId) || '',
      paymentMode: response.paymentMode || (response.paymentDetails && response.paymentDetails[0]?.paymentMode) || '',
      paymentDetails: response.paymentDetails || [],
    };
  } catch (error) {
    return {
      merchantOrderId,
      orderId: '',
      state: 'FAILED',
      amount: 0,
      expireAt: null,
      transactionId: '',
      paymentMode: '',
      paymentDetails: [],
      error: error.message || 'Unknown error',
    };
  }
};
