import Razorpay from 'razorpay';

/**
 * Returns configured Razorpay server credentials without leaking secrets.
 */
export function getRazorpayCredentials() {
  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();

  const isPlaceholder =
    !keyId ||
    !keySecret ||
    keyId.includes('your_key_id') ||
    keySecret.includes('your_razorpay_secret');

  return {
    keyId,
    keySecret,
    isConfigured: !isPlaceholder,
  };
}

/**
 * Instantiates the Razorpay SDK client for server-side API calls.
 */
export function createRazorpayClient(): Razorpay {
  const { keyId, keySecret, isConfigured } = getRazorpayCredentials();

  if (!isConfigured) {
    throw new Error(
      'Razorpay API credentials are not configured yet. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local.'
    );
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}
