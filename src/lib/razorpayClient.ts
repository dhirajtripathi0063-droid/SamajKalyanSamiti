export interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface RazorpayCheckoutInput {
  amount: number;
  donorName: string;
  email: string;
  phone: string;
  panNumber?: string;
  address?: string;
  causeId: string;
  causeTitle: string;
  frequency: 'one-time' | 'monthly';
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, any>) => {
      open: () => void;
      on: (event: string, cb: (response: any) => void) => void;
    };
  }
}

let scriptPromise: Promise<boolean> | null = null;

/**
 * Dynamically loads the official Razorpay Checkout SDK once per session.
 */
export function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => {
        scriptPromise = null;
        resolve(false);
      });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      scriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Creates a Razorpay order, opens Razorpay Checkout, verifies the payment signature,
 * and saves the verified donation record in MongoDB.
 */
export async function initiateRazorpayDonation(
  input: RazorpayCheckoutInput,
  callbacks: {
    onVerified: (donation: any) => void;
    onError: (message: string) => void;
    onDismiss?: () => void;
  }
): Promise<void> {
  const sdkLoaded = await loadRazorpayScript();
  if (!sdkLoaded || !window.Razorpay) {
    callbacks.onError('Unable to load Razorpay Checkout SDK. Please check your internet connection and try again.');
    return;
  }

  const orderRes = await fetch('/api/razorpay/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  const orderData = await orderRes.json();
  if (!orderRes.ok || !orderData.success) {
    callbacks.onError(orderData.error || 'Failed to initialize Razorpay payment order.');
    return;
  }

  const options = {
    key: orderData.keyId,
    amount: orderData.order.amount,
    currency: orderData.order.currency,
    name: 'Samaj Kalyan Samiti',
    description: `${input.causeTitle} (${input.frequency === 'monthly' ? 'Monthly Seva' : 'One-Time Seva'})`,
    image: '/images/logo.jpg',
    order_id: orderData.order.id,
    prefill: {
      name: input.donorName,
      email: input.email,
      contact: input.phone,
    },
    notes: {
      causeId: input.causeId,
      causeTitle: input.causeTitle,
      panNumber: input.panNumber || '',
      frequency: input.frequency,
    },
    theme: {
      color: '#ea580c',
    },
    modal: {
      ondismiss: () => {
        callbacks.onDismiss?.();
      },
    },
    handler: async (response: RazorpaySuccessResponse) => {
      try {
        const verifyRes = await fetch('/api/razorpay/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...response,
            donorDetails: input,
          }),
        });

        const verifyData = await verifyRes.json();
        if (!verifyRes.ok || !verifyData.success) {
          callbacks.onError(verifyData.error || 'Payment verification failed. Please contact support with your Payment ID.');
          return;
        }

        callbacks.onVerified(verifyData.donation);
      } catch (err: any) {
        callbacks.onError(err?.message || 'Error verifying Razorpay payment.');
      }
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on('payment.failed', (failureResp: any) => {
    const desc = failureResp?.error?.description || 'Payment failed or was declined by bank.';
    callbacks.onError(desc);
  });
  rzp.open();
}
