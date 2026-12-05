import { FormEvent, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  FINISH_OPTIONS,
  FinishName,
  PRICING_TIERS,
  TierKey,
} from '../data/solsticeData';

interface OrderDrawerProps {
  open: boolean;
  selectedTier: TierKey;
  selectedFinish: FinishName;
  quantity: number;
  onSelectTier: (tier: TierKey) => void;
  onSelectFinish: (finish: FinishName) => void;
  onChangeQuantity: (qty: number) => void;
  onClose: () => void;
}

export function OrderDrawer({
  open,
  selectedTier,
  selectedFinish,
  quantity,
  onSelectTier,
  onSelectFinish,
  onChangeQuantity,
  onClose,
}: OrderDrawerProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!open) return null;

  const tierObj = PRICING_TIERS.find((t) => t.id === selectedTier) ?? PRICING_TIERS[1];
  const finishObj = FINISH_OPTIONS.find((f) => f.name === selectedFinish) ?? FINISH_OPTIONS[0];
  const total = tierObj.price * quantity;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!fullName.trim() || !trimmedEmail || !address.trim() || !postalCode.trim()) {
      setErrorMsg('Please complete all shipping fields before placing your order.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address for order confirmation.');
      return;
    }

    setErrorMsg(null);
    const code = `SL-${Math.floor(1040 + (total % 890))}`;
    setConfirmedOrderId(code);
  }

  function handleCloseAndReset() {
    setConfirmedOrderId(null);
    setErrorMsg(null);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div className="w-full max-w-md bg-paper text-ink h-full overflow-y-auto border-l border-border p-6 md:p-8 flex flex-col justify-between gap-8 shadow-2xl">
        <div className="flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-border">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-[11px] text-muted">Direct order</span>
              <h2 id="order-drawer-title" className="font-headline text-[24px] font-semibold text-ink">
                {confirmedOrderId ? 'Order confirmed' : 'Your Solstice One'}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCloseAndReset}
              aria-label="Close order drawer"
              className="w-10 h-10 rounded flex items-center justify-center text-ink hover:bg-border/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ink"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {confirmedOrderId ? (
            <div className="flex flex-col gap-6">
              <div className="bg-card border border-ink rounded-xl p-6 flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-accent text-on-accent flex items-center justify-center">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-label text-[12px] text-muted tabular-nums">
                  Order #{confirmedOrderId} Confirmed · Preparing Shipment
                </span>
                <h3 className="font-title text-[20px] font-semibold text-ink">
                  Thank you, {fullName.trim()}.
                </h3>
                <p className="font-body text-[14px] leading-[21px] text-muted">
                  Your receipt and tracking link have been sent to {email.trim()}. Ships within 3
                  business days with a 30-day home trial.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3 text-[14px]">
                <div className="flex items-center justify-between">
                  <span className="text-muted">Configuration</span>
                  <span className="font-medium text-ink">{tierObj.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Finish</span>
                  <span className="font-medium text-ink">{finishObj.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Quantity</span>
                  <span className="font-medium text-ink tabular-nums">{quantity}</span>
                </div>
                <div className="pt-3 border-t border-border flex items-baseline justify-between">
                  <span className="font-label text-[12px] text-muted">Total paid</span>
                  <span className="font-headline text-[22px] font-semibold text-ink tabular-nums">
                    ${total}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseAndReset}
                className="w-full bg-primary text-on-primary rounded px-5 py-3 font-label text-[13px] font-medium cursor-pointer hover:opacity-90 transition-opacity"
              >
                Return to Solstice
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              {/* Itemized Summary */}
              <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-[16px] font-semibold text-ink">
                      Solstice {tierObj.name}
                    </span>
                    <div className="flex items-center gap-2 font-label text-[12px] text-muted">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: finishObj.swatchHex }}
                      />
                      <span>{finishObj.name}</span>
                    </div>
                  </div>
                  <span className="font-title text-[16px] font-semibold text-ink tabular-nums">
                    ${tierObj.price}
                  </span>
                </div>

                {/* Tier Quick-Switch */}
                <div className="grid grid-cols-3 gap-1.5">
                  {PRICING_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTier(t.id)}
                      className={`px-2.5 py-1.5 rounded font-label text-[11px] whitespace-nowrap transition-colors cursor-pointer ${
                        t.id === selectedTier
                          ? 'bg-primary text-on-primary'
                          : 'bg-paper text-ink border border-border hover:border-ink'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>

                {/* Finish Quick-Switch */}
                <div className="grid grid-cols-3 gap-1.5">
                  {FINISH_OPTIONS.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => onSelectFinish(f.name)}
                      className={`px-2 py-1.5 rounded font-label text-[11px] truncate transition-colors cursor-pointer ${
                        f.name === selectedFinish
                          ? 'bg-primary text-on-primary'
                          : 'bg-paper text-ink border border-border hover:border-ink'
                      }`}
                    >
                      {f.name.replace('Matte ', '').replace('Brushed ', '')}
                    </button>
                  ))}
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <span className="font-label text-[12px] text-muted">Quantity</span>
                  <div className="inline-flex items-center gap-3 bg-paper border border-border rounded px-2 py-1">
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                      aria-label="Decrease order quantity"
                      className="w-7 h-7 flex items-center justify-center rounded hover:bg-card cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-title text-[14px] font-semibold tabular-nums min-w-[2ch] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(Math.min(10, quantity + 1))}
                      aria-label="Increase order quantity"
                      className="w-7 h-7 flex items-center justify-center rounded hover:bg-card cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Shipping Details */}
              <div className="flex flex-col gap-3">
                <span className="font-label text-[12px] text-muted">Shipping details</span>

                <div className="flex flex-col gap-1">
                  <label htmlFor="order-name" className="font-label text-[11px] text-muted">
                    Full name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Maren Lindholm"
                    className="w-full bg-card border border-border rounded px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="order-email" className="font-label text-[11px] text-muted">
                    Email address
                  </label>
                  <input
                    id="order-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maren@studio.dk"
                    className="w-full bg-card border border-border rounded px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="order-address" className="font-label text-[11px] text-muted">
                    Street address
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Bredgade 42, 3. tv"
                    className="w-full bg-card border border-border rounded px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="order-postal" className="font-label text-[11px] text-muted">
                    Postal code & city
                  </label>
                  <input
                    id="order-postal"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1260 København K"
                    className="w-full bg-card border border-border rounded px-3.5 py-2.5 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="font-body text-[13px] text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {errorMsg}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-border flex flex-col gap-3">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-muted">Shipping & 30-day home trial</span>
                  <span className="font-medium text-ink">Free</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="font-label text-[12px] text-muted">Order total</span>
                  <span className="font-headline text-[26px] font-semibold text-ink tabular-nums">
                    ${total}
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-on-accent rounded px-5 py-3 font-label text-[13px] font-medium whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Place order · ${total}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
