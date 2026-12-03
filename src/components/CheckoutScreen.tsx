import { useMemo, useState } from 'react';
import { TRANSLATIONS } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import type { CallbackSlot, Language, QuoteItem } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface CheckoutFormPayload {
  customerName: string;
  phone: string;
  lineId: string;
  callbackSlot: CallbackSlot;
  deliveryDate: string;
  customerNote: string;
  items: QuoteItem[];
  totalBags: number;
  totalKg: number;
  totalAmount: number;
}

interface CheckoutScreenProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  cart: Record<string, number>;
  onUpdateQty: (productId: string, delta: number) => void;
  initialCustomerName: string;
  initialPhone: string;
  initialLineId: string;
  initialSlot: CallbackSlot;
  onBackToCatalog: () => void;
  onSubmitQuote: (payload: CheckoutFormPayload) => void;
}

const SLOTS: CallbackSlot[] = ['immediate', 'morning', 'afternoon'];

export function CheckoutScreen({
  lang,
  onLangChange,
  cart,
  onUpdateQty,
  initialCustomerName,
  initialPhone,
  initialLineId,
  initialSlot,
  onBackToCatalog,
  onSubmitQuote,
}: CheckoutScreenProps) {
  const t = TRANSLATIONS[lang].checkout;
  const catT = TRANSLATIONS[lang].catalog;

  const [customerName, setCustomerName] = useState(initialCustomerName);
  const [phone, setPhone] = useState(initialPhone);
  const [lineId, setLineId] = useState(initialLineId);
  const [callbackSlot, setCallbackSlot] = useState<CallbackSlot>(initialSlot);
  const [deliveryDate, setDeliveryDate] = useState('2026-12-07');
  const [customerNote, setCustomerNote] = useState('');
  const [proposedPrices, setProposedPrices] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState('');

  const { items, totalBags, totalKg, totalAmount } = useMemo(() => {
    const selectedItems: QuoteItem[] = [];
    let bags = 0;
    let kg = 0;
    let amount = 0;
    for (const p of PRODUCTS) {
      const q = cart[p.id] || 0;
      if (q > 0) {
        const lineKg = Math.round(q * p.packKg * 10) / 10;
        const rawOffer = proposedPrices[p.id];
        const parsedOffer = rawOffer !== undefined && rawOffer.trim() !== '' ? Number(rawOffer) : NaN;
        const effectivePrice =
          !Number.isNaN(parsedOffer) && parsedOffer > 0 ? parsedOffer : p.pricePerKg;
        const lineSubtotal = Math.round(lineKg * effectivePrice);

        bags += q;
        kg += lineKg;
        amount += lineSubtotal;
        selectedItems.push({
          productId: p.id,
          name: p.sku,
          packaging: p.packagingLabel[lang],
          size: p.sizeLabel,
          bags: q,
          unitLabel: p.unitLabel[lang],
          kg: lineKg,
          price: p.pricePerKg,
          proposedPrice:
            !Number.isNaN(parsedOffer) && parsedOffer > 0 && parsedOffer !== p.pricePerKg
              ? parsedOffer
              : undefined,
          subtotal: lineSubtotal,
        });
      }
    }
    return {
      items: selectedItems,
      totalBags: bags,
      totalKg: Math.round(kg * 10) / 10,
      totalAmount: Math.round(amount),
    };
  }, [cart, proposedPrices, lang]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg(t.validationError);
      return;
    }
    if (items.length === 0) return;
    setErrorMsg('');
    onSubmitQuote({
      customerName: customerName.trim(),
      phone: phone.trim(),
      lineId: lineId.trim() || '-',
      callbackSlot,
      deliveryDate,
      customerNote: customerNote.trim(),
      items,
      totalBags,
      totalKg,
      totalAmount,
    });
  };

  return (
    <div className="min-h-[calc(100vh-44px)] max-w-6xl mx-auto bg-light-surface flex flex-col pb-28">
      {/* Crimson-Gold Brand Header */}
      <header className="bg-light-primary text-light-on-primary rounded-b-3xl shadow-md sticky top-0 z-20 px-4 md:px-6 py-3 flex items-center justify-between gap-2 md:mx-4 md:mt-3 md:rounded-3xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBackToCatalog}
            aria-label={t.backToCatalog}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <div className="min-w-0">
            <h1 className="font-headline text-[16px] md:text-[18px] font-semibold text-light-on-primary leading-tight truncate">
              {t.pageTitle}
            </h1>
            <p className="font-body text-[12px] text-light-on-primary-container truncate">
              {t.pageSubtitle}
            </p>
          </div>
        </div>

        <LanguageSwitcher lang={lang} onChange={onLangChange} />
      </header>

      <main className="px-4 pt-5 flex-1">
        {items.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-8 text-center shadow-sm max-w-lg mx-auto mt-6 flex flex-col items-center gap-3">
            <span
              className="material-symbols-outlined text-4xl text-light-outline"
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
              {t.emptyCartTitle}
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant">{t.emptyCartDesc}</p>
            <button
              type="button"
              onClick={onBackToCatalog}
              className="mt-2 px-5 py-2.5 rounded-[10px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {t.backToCatalog}
            </button>
          </div>
        ) : (
          <form
            id="quote-checkout-form"
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Ordered Items + Optional Proposed Price */}
            <section
              aria-labelledby="items-heading"
              className="lg:col-span-6 flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="items-heading"
                  className="font-headline text-[16px] font-semibold text-light-on-surface"
                >
                  {t.itemsHeading(items.length)}
                </h2>
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="font-label text-[14px] font-semibold text-light-primary hover:underline cursor-pointer"
                >
                  {t.editLink}
                </button>
              </div>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-sm p-4 flex flex-col gap-3">
                <div className="flex flex-col divide-y divide-light-outline-variant">
                  {items.map((item) => {
                    const pid = item.productId || '';
                    return (
                      <div key={item.name} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-title text-[15px] font-semibold text-light-on-surface">
                              {item.name}
                            </p>
                            <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                              {item.packaging} · {item.size} · {item.bags.toLocaleString('en-US')}{' '}
                              {item.unitLabel} ({item.kg.toLocaleString('en-US')} {catT.kgUnit}) ×{' '}
                              {item.proposedPrice ?? item.price} {catT.bahtPerKgUnit}
                            </p>
                          </div>
                          <p className="font-title text-[16px] font-semibold text-light-on-surface tabular-nums shrink-0">
                            ฿{item.subtotal.toLocaleString('en-US')}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center bg-light-surface-container-low rounded-full p-0.5 gap-1">
                            <button
                              type="button"
                              onClick={() => pid && onUpdateQty(pid, -1)}
                              aria-label={`ลดจำนวน ${item.name}`}
                              className="w-6 h-6 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="font-mono text-[12px] font-semibold px-1.5 tabular-nums">
                              {item.bags}
                            </span>
                            <button
                              type="button"
                              onClick={() => pid && onUpdateQty(pid, 1)}
                              aria-label={`เพิ่มจำนวน ${item.name}`}
                              className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary-container cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>

                          <label className="inline-flex items-center gap-1.5 text-[12px] font-body text-light-on-surface-variant">
                            <span>{t.proposedPriceLabel}:</span>
                            <input
                              type="number"
                              min={1}
                              step="1"
                              value={proposedPrices[pid] ?? ''}
                              onChange={(e) =>
                                setProposedPrices((prev) => ({ ...prev, [pid]: e.target.value }))
                              }
                              placeholder={`${item.price}`}
                              className="w-20 bg-light-surface-container-low border border-light-outline-variant rounded-[8px] px-2 py-1 text-right font-mono text-[13px] text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                  <span className="font-body text-[14px] text-light-on-surface-variant tabular-nums">
                    {t.totalSummary(totalBags, totalKg)}
                  </span>
                  <span className="font-headline text-[20px] font-semibold text-light-primary tabular-nums">
                    ฿{totalAmount.toLocaleString('en-US')}
                  </span>
                </footer>

                <div
                  className={`rounded-xl px-3 py-2 text-[12px] font-body flex items-center gap-2 ${
                    totalKg >= 720
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-secondary-container text-light-on-secondary-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                    {totalKg >= 720 ? 'check_circle' : 'scale'}
                  </span>
                  <span>{totalKg >= 720 ? t.moqStatusMet : t.moqStatusUnder(totalKg)}</span>
                </div>
              </article>
            </section>

            {/* Right Column: Customer Proposal & Contact Form */}
            <section
              aria-labelledby="pickup-heading"
              className="lg:col-span-6 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-2.5">
                <h2
                  id="pickup-heading"
                  className="font-headline text-[16px] font-semibold text-light-on-surface"
                >
                  {t.pickupHeading}
                </h2>

                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-sm p-4 flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="customer-name"
                      className="font-label text-[14px] font-semibold text-light-on-surface"
                    >
                      {t.customerNameLabel}
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.customerNamePlaceholder}
                      className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-[10px] px-3 py-2.5 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="customer-phone"
                        className="font-label text-[14px] font-semibold text-light-on-surface"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-[10px] px-3 py-2.5 font-body text-[14px] text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="line-id"
                        className="font-label text-[14px] font-semibold text-light-on-surface"
                      >
                        {t.lineIdLabel}
                      </label>
                      <input
                        id="line-id"
                        type="text"
                        value={lineId}
                        onChange={(e) => setLineId(e.target.value)}
                        placeholder={t.lineIdPlaceholder}
                        className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-[10px] px-3 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="delivery-date"
                      className="font-label text-[14px] font-semibold text-light-on-surface"
                    >
                      {t.deliveryDateLabel}
                    </label>
                    <input
                      id="delivery-date"
                      type="date"
                      value={deliveryDate}
                      min="2026-12-01"
                      max="2026-12-15"
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-[10px] px-3 py-2.5 font-body text-[14px] text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                    />
                    <span className="font-body text-[11px] text-light-on-surface-variant">
                      {t.deliveryDateHint}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[14px] font-semibold text-light-on-surface">
                      {t.callbackLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {SLOTS.map((slot) => {
                        const active = callbackSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setCallbackSlot(slot)}
                            aria-pressed={active}
                            className={`px-2 py-2.5 rounded-[10px] font-label text-[13px] md:text-[14px] font-semibold text-center whitespace-nowrap transition-colors duration-100 cursor-pointer ${
                              active
                                ? 'bg-light-primary text-light-on-primary'
                                : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                            }`}
                          >
                            {t.slots[slot]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="customer-note"
                      className="font-label text-[14px] font-semibold text-light-on-surface"
                    >
                      {t.customerNoteLabel}
                    </label>
                    <textarea
                      id="customer-note"
                      rows={2}
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder={t.customerNotePlaceholder}
                      className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-[10px] px-3 py-2 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="bg-light-error-container text-light-on-error-container rounded-[10px] px-3 py-2 font-body text-[13px] flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        error
                      </span>
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quote Notice */}
              <div className="bg-brand-gold/20 border border-brand-gold rounded-2xl p-3.5 flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <p className="font-body text-[12px] md:text-[13px] text-light-on-surface leading-5">
                  {t.noticeText}
                </p>
              </div>
            </section>
          </form>
        )}
      </main>

      {/* Floating Dark Bottom CTA Bar */}
      {items.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-30 flex justify-center pointer-events-none px-4 pb-3">
          <div className="w-full max-w-md md:max-w-lg bg-light-on-surface text-light-surface-container-lowest rounded-2xl p-2 pointer-events-auto shadow-xl">
            <button
              type="submit"
              form="quote-checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-100 px-6 py-3 rounded-[10px] font-label text-[14px] font-semibold whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                request_quote
              </span>
              <span>{t.ctaSubmit(totalAmount.toLocaleString('en-US'))}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
