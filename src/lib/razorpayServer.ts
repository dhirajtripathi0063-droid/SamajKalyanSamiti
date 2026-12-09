import Razorpay from 'razorpay';

function cleanEnvValue(val?: string): string {
  if (!val) return '';
  return val.trim().replace(/^['"]|['"]$/g, '').trim();
}

/**
 * Returns configured Razorpay server credentials without leaking secrets.
 */
export function getRazorpayCredentials() {
  const keyId = cleanEnvValue(
    process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
  );
  const keySecret = cleanEnvValue(
    process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET
  );

  const isPlaceholder =
    !keyId ||
    !keySecret ||
    keyId.includes('your_key_id') ||
    keySecret.includes('your_razorpay_secret');

  const isModeMismatch =
    (keyId.startsWith('rzp_live_') && keySecret.startsWith('rzp_test_')) ||
    (keyId.startsWith('rzp_test_') && keySecret.startsWith('rzp_live_'));

  return {
    keyId,
    keySecret,
    isConfigured: !isPlaceholder && !isModeMismatch,
    isModeMismatch,
  };
}

/**
 * Instantiates the Razorpay SDK client for server-side API calls.
 */
export function createRazorpayClient(): Razorpay {
  const { keyId, keySecret, isConfigured, isModeMismatch } = getRazorpayCredentials();

  if (isModeMismatch) {
    throw new Error('Razorpay Key ID and Key Secret mode mismatch.');
  }

  if (!isConfigured) {
    throw new Error(
      'Razorpay API credentials are not configured yet. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your environment variables.'
    );
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}
