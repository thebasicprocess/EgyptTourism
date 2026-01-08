'use client';

import { useState } from 'react';

interface PaymentFormProps {
  amount: number;
  onSuccess: (paymentIntentId: string) => void;
  onCancel: () => void;
}

export default function PaymentForm({
  amount,
  onSuccess,
  onCancel,
}: PaymentFormProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);

    const cleanCardNumber = cardNumber.replace(/\s/g, '');

    if (cleanCardNumber.length < 13) {
      setError('Please enter a valid card number');
      setIsProcessing(false);
      return;
    }

    if (expiry.length < 5) {
      setError('Please enter a valid expiry date');
      setIsProcessing(false);
      return;
    }

    if (cvc.length < 3) {
      setError('Please enter a valid CVC');
      setIsProcessing(false);
      return;
    }

    if (!name.trim()) {
      setError('Please enter the cardholder name');
      setIsProcessing(false);
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (cleanCardNumber === '4000000000000002') {
        setError('Your card was declined. Please try a different card.');
        setIsProcessing(false);
        return;
      }

      const demoPaymentIntentId = `pi_demo_${Date.now()}_${Math.random()
        .toString(36)
        .substr(2, 9)}`;

      onSuccess(demoPaymentIntentId);
    } catch (err) {
      setError('Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Demo Notice */}
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <h4 className="text-sm font-medium text-amber-800">Demo Mode</h4>
            <p className="text-xs text-amber-700 mt-1">
              Use test card: <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono">4242 4242 4242 4242</code>
              <br />
              Any future date and any 3-digit CVC.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4">
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4 text-red-500 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-red-700">{error}</span>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="cardName"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Cardholder Name
        </label>
        <input
          type="text"
          id="cardName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-field"
          placeholder="John Smith"
          disabled={isProcessing}
        />
      </div>

      <div>
        <label
          htmlFor="cardNumber"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Card Number
        </label>
        <div className="relative">
          <input
            type="text"
            id="cardNumber"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            maxLength={19}
            className="input-field pl-11"
            placeholder="4242 4242 4242 4242"
            disabled={isProcessing}
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <svg
              className="w-5 h-5 text-stone-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="expiry"
            className="block text-sm font-medium text-stone-700 mb-1.5"
          >
            Expiry Date
          </label>
          <input
            type="text"
            id="expiry"
            value={expiry}
            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
            maxLength={5}
            className="input-field"
            placeholder="MM/YY"
            disabled={isProcessing}
          />
        </div>
        <div>
          <label
            htmlFor="cvc"
            className="block text-sm font-medium text-stone-700 mb-1.5"
          >
            CVC
          </label>
          <input
            type="text"
            id="cvc"
            value={cvc}
            onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
            maxLength={4}
            className="input-field"
            placeholder="123"
            disabled={isProcessing}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-stone-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 text-stone-600 hover:text-stone-900 font-medium text-sm transition-colors"
          disabled={isProcessing}
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isProcessing}
          className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center text-sm"
        >
          {isProcessing ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Processing...
            </>
          ) : (
            `Pay $${amount}`
          )}
        </button>
      </div>

      <div className="flex items-center justify-center text-xs text-stone-400 pt-2">
        <svg
          className="w-3.5 h-3.5 mr-1.5 text-green-500"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
            clipRule="evenodd"
          />
        </svg>
        Secured by SSL encryption
      </div>
    </form>
  );
}
