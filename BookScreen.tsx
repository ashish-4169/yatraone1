import { useState, useEffect } from 'react';
import { Check, ChevronDown, ChevronUp, CreditCard, Wallet } from 'lucide-react';

export function BookScreen() {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [priceExpanded, setPriceExpanded] = useState(false);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [bookedItems, setBookedItems] = useState<string[]>([]);
  const [lockTime] = useState(Date.now() + 9 * 60 * 1000 + 45 * 1000);

  // Countdown timer
  const formatTime = () => {
    const diff = Math.max(0, lockTime - Date.now());
    const mins = Math.floor(diff / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const [timeDisplay, setTimeDisplay] = useState(formatTime());
  useEffect(() => {
    const interval = setInterval(() => setTimeDisplay(formatTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleBook = () => {
    if (booking || booked) return;
    setBooking(true);

    const items = ['Bus', 'Metro', 'Auto'];
    items.forEach((item, index) => {
      setTimeout(() => {
        setBookedItems((prev) => [...prev, item]);
        if (index === items.length - 1) {
          setTimeout(() => {
            setBooking(false);
            setBooked(true);
          }, 500);
        }
      }, (index + 1) * 500);
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-28">
      {/* Header */}
      <div className="bg-deep-indigo px-4 pt-12 pb-6">
        <h1 className="text-white font-bold text-xl">Book & Pay</h1>
      </div>

      {/* Pulsing Price Lock Timer Banner */}
      <div className="px-4 -mt-2">
        <div className="bg-green-50 border-l-[3px] border-l-[#16A34A] rounded-r-xl p-3 flex items-center justify-between price-lock-bar shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-base">🔒</span>
            <span className="text-xs text-green-800 font-bold uppercase tracking-wider">
              Price locked for <span className="font-extrabold text-sm text-green-950 ml-0.5">{timeDisplay}</span>
            </span>
          </div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">
        {/* Receipt Style Segment Breakdown */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm relative overflow-hidden">
          <div className="relative space-y-0">
            {/* Dashed connecting vertical line */}
            <div className="absolute left-[22px] top-4 bottom-4 border-l border-dashed border-gray-300 z-0" />

            {/* Bus Row */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-coral-orange border-2 border-white ring-1 ring-coral-orange" />
                <span className="text-dark-text font-medium text-sm">Bus 14</span>
              </div>
              <span className="font-extrabold text-dark-text text-sm">₹18</span>
            </div>

            {/* Metro Row */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white ring-1 ring-blue-500" />
                <span className="text-dark-text font-medium text-sm">Metro Yellow Line</span>
              </div>
              <span className="font-extrabold text-dark-text text-sm">₹30</span>
            </div>

            {/* Auto Row */}
            <div className="flex items-center justify-between py-3 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-purple-500 border-2 border-white ring-1 ring-purple-500" />
                <span className="text-dark-text font-medium text-sm">Auto Journey</span>
              </div>
              <span className="font-extrabold text-dark-text text-sm">₹14</span>
            </div>
          </div>
        </div>

        {/* Sticky Total Bar (Stays visible as user scrolls) */}
        <div className="sticky bottom-[72px] z-40 bg-[#0F172A] text-white rounded-xl p-4 flex items-center justify-between shadow-lg mt-4 border border-slate-800">
          <span className="font-semibold text-gray-300 text-sm">Total Price</span>
          <span className="font-extrabold text-xl text-white">₹62</span>
        </div>

        {/* Premium Savings Card */}
        <div className="savings-card rounded-xl p-4 text-white flex items-center justify-between">
          <div>
            <p className="text-green-100 text-xs font-semibold uppercase tracking-wider">✨ You're saving</p>
            <p className="text-2xl font-bold mt-1">₹24 vs Taxi</p>
          </div>
          <div className="bg-white text-success-green font-bold px-3.5 py-1 rounded-full text-xs shadow-sm">
            -28%
          </div>
        </div>

        {/* Why This Price */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <button
            onClick={() => setPriceExpanded(!priceExpanded)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="font-bold text-dark-text text-sm">Why this price?</span>
            {priceExpanded ? (
              <ChevronUp size={18} className="text-gray-400" />
            ) : (
              <ChevronDown size={18} className="text-gray-400" />
            )}
          </button>
          {priceExpanded && (
            <p className="mt-3 text-sm text-gray-600 bg-gray-50 rounded-lg p-3 border border-[#E2E8F0]">
              Fixed fare calculated from real-time demand data. No surge pricing ever. Price locked
              for 10 minutes.
            </p>
          )}
        </div>

        {/* Driver Info */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-bold tracking-wide mb-3">Your Auto Driver</p>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-ai-indigo flex items-center justify-center text-white font-bold text-lg shadow-sm">
              RK
            </div>
            <div className="flex-1">
              <p className="font-bold text-dark-text text-lg leading-tight">Rahul Kumar</p>
              <p className="text-xs text-gray-500 font-semibold mt-1">★ 4.8 Rating</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                  <Check size={12} />
                  Verified Driver
                </span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                  <Check size={12} />
                  Police Verified
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <p className="text-sm font-bold text-dark-text mb-3">Payment Method</p>
          <div className="flex gap-2 mb-4">
            {['upi', 'card', 'wallet'].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method as any)}
                className={`btn-tap flex-1 py-2 rounded-lg font-bold text-xs uppercase border transition-all ${
                  paymentMethod === method
                    ? 'bg-ai-indigo text-white border-ai-indigo shadow-md shadow-ai-indigo/20'
                    : 'bg-white text-gray-600 border-[#E2E8F0]'
                }`}
              >
                {method}
              </button>
            ))}
          </div>

          {paymentMethod === 'upi' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center border border-[#E2E8F0]">
                <CreditCard size={20} className="text-gray-600" />
              </div>
              <div>
                <p className="font-bold text-dark-text text-sm">Google Pay</p>
                <p className="text-xs text-gray-500 font-semibold">9876543210@paytm</p>
              </div>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center border border-[#E2E8F0]">
                <CreditCard size={20} className="text-gray-600" />
              </div>
              <div>
                <p className="font-bold text-dark-text text-sm">**** 4532</p>
                <p className="text-xs text-gray-500 font-semibold">Visa Credit Card</p>
              </div>
            </div>
          )}

          {paymentMethod === 'wallet' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center border border-[#E2E8F0]">
                <Wallet size={20} className="text-gray-600" />
              </div>
              <div>
                <p className="font-bold text-dark-text text-sm">YatraOne Wallet</p>
                <p className="text-xs text-gray-500 font-semibold">Balance: ₹150</p>
              </div>
            </div>
          )}
        </div>

        {/* Book Button */}
        {!booked ? (
          <button
            onClick={handleBook}
            disabled={booking}
            className={`btn-tap w-full bg-coral-orange text-white font-bold py-4 rounded-xl shadow-lg shadow-coral-orange/20 mt-4 ${
              booking ? 'opacity-80' : ''
            }`}
          >
            {booking ? (
              <div className="flex items-center justify-center gap-3">
                {['Bus', 'Metro', 'Auto'].map((item) => (
                  <span key={item} className="flex items-center gap-1 text-xs">
                    {item}
                    {bookedItems.includes(item) && <Check size={14} className="text-green-300" />}
                  </span>
                ))}
              </div>
            ) : (
              `Book All - Pay ₹62`
            )}
          </button>
        ) : (
          <div className="bg-success-green rounded-xl p-6 text-center mt-4 shadow-lg shadow-success-green/20">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-3">
              <Check size={32} className="text-success-green" />
            </div>
            <p className="text-white font-bold text-xl">Journey Booked!</p>
            <p className="text-green-100 mt-1 text-sm font-semibold">Your journey details have been sent</p>
          </div>
        )}
      </div>
    </div>
  );
}
