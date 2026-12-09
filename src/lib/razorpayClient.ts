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
    const finish = (ok: boolean) => {
      if (!ok) scriptPromise = null;
      resolve(ok);
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      const checkTimer = window.setTimeout(() => {
        finish(Boolean(window.Razorpay));
      }, 6000);
      existing.addEventListener('load', () => {
        window.clearTimeout(checkTimer);
        finish(Boolean(window.Razorpay));
      });
      existing.addEventListener('error', () => {
        window.clearTimeout(checkTimer);
        finish(false);
      });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;

    const timeout = window.setTimeout(() => {
      finish(Boolean(window.Razorpay));
    }, 10000);

    script.onload = () => {
      window.clearTimeout(timeout);
      finish(Boolean(window.Razorpay));
    };
    script.onerror = () => {
      window.clearTimeout(timeout);
      finish(false);
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

async function fetchJsonWithTimeout(url: string, options: RequestInit, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await res.json()
      : { error: `Server returned unexpected response (${res.status})` };
    return { res, data };
  } finally {
    window.clearTimeout(timer);
  }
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
  try {
    const sdkLoaded = await loadRazorpayScript();
    if (!sdkLoaded || !window.Razorpay) {
      callbacks.onError(
        'Unable to load Razorpay Checkout SDK. Please check your internet connection or use Direct QR / Bank NEFT.'
      );
      return;
    }

    const { res: orderRes, data: orderData } = await fetchJsonWithTimeout('/api/razorpay/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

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
      image: `${window.location.origin}/images/logo.jpg`,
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
          const { res: verifyRes, data: verifyData } = await fetchJsonWithTimeout(
            '/api/razorpay/verify-payment',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                donorDetails: input,
              }),
            },
            25000
          );

          if (!verifyRes.ok || !verifyData.success) {
            callbacks.onError(
              verifyData.error ||
                `Payment succeeded (${response.razorpay_payment_id}) but verification failed. Please contact support.`
            );
            return;
          }

          callbacks.onVerified(verifyData.donation);
        } catch (err: any) {
          callbacks.onError(
            err?.name === 'AbortError'
              ? 'Verification timed out. Your payment will be reconciled automatically.'
              : err?.message || 'Error verifying Razorpay payment.'
          );
        }
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (failureResp: any) => {
      const desc = failureResp?.error?.description || 'Payment failed or was declined by bank.';
      callbacks.onError(desc);
    });
    rzp.open();
  } catch (err: any) {
    callbacks.onError(
      err?.name === 'AbortError'
        ? 'Connection to payment server timed out. Please try again or use Direct QR / Bank NEFT.'
        : err?.message || 'Unable to connect to Razorpay gateway.'
    );
  }
}
