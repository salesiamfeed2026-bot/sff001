import { useState } from 'react';
import { TRANSLATIONS } from '../data/i18n';
import { BRAND_LOGO_IMG } from '../data/products';
import type { Language, QuoteLead } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SafeImage } from './SafeImage';

interface ConfirmationScreenProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  ticket: QuoteLead;
  onBrowseMore: () => void;
  onInspectInDashboard: (leadId: string) => void;
}

export function ConfirmationScreen({
  lang,
  onLangChange,
  ticket,
  onBrowseMore,
  onInspectInDashboard,
}: ConfirmationScreenProps) {
  const t = TRANSLATIONS[lang].confirmation;
  const [showLineModal, setShowLineModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(ticket.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-[calc(100vh-44px)] max-w-3xl mx-auto bg-light-surface flex flex-col pb-8">
      {/* Crimson-Gold Brand Header */}
      <header className="bg-light-primary text-light-on-primary rounded-b-3xl shadow-md px-4 md:px-6 py-3 flex items-center justify-between gap-2 md:mx-4 md:mt-3 md:rounded-3xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <SafeImage
            src={BRAND_LOGO_IMG}
            alt="โลโก้ไก่นำโชค"
            fallbackIcon="storefront"
            className="w-10 h-10 rounded-full object-cover border-2 border-brand-gold shrink-0 bg-white"
          />
          <div className="min-w-0">
            <h1 className="font-headline text-[16px] md:text-[18px] font-semibold text-light-on-primary leading-tight truncate">
              {t.pageTitle}
            </h1>
            <p className="font-body text-[12px] text-light-on-primary-container truncate">
              {t.companyName}
            </p>
          </div>
        </div>

        <LanguageSwitcher lang={lang} onChange={onLangChange} />
      </header>

      <main className="px-4 py-5 flex flex-col gap-4 flex-1">
        {/* Quote Confirmation Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-brand-gold px-4 py-3 flex items-center justify-between gap-2">
            <div>
              <span className="font-label text-[11px] font-semibold tracking-[0.2px] text-on-brand-gold block">
                {t.refLabel}
              </span>
              <p className="font-mono text-[20px] leading-7 font-bold text-on-brand-gold tabular-nums whitespace-nowrap">
                {ticket.id}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 bg-success-container text-on-success-container px-3 py-1 rounded-full font-label text-[11px] font-semibold shrink-0">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                check_circle
              </span>
              <span>{t.statusBadge}</span>
            </span>
          </div>

          <div className="p-4 md:p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
              <div>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  {t.nextStepLabel}
                </p>
                <p className="font-label text-[14px] font-semibold text-light-primary">
                  {t.nextStepValue}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-body text-[12px] text-light-on-surface-variant">{t.dateLabel}</p>
                <p className="font-label text-[14px] font-semibold text-light-on-surface tabular-nums">
                  {t.dateValue}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  {t.contactLabel}
                </p>
                <p className="font-title text-[15px] font-semibold text-light-on-surface">
                  {ticket.customer}
                </p>
              </div>
              <div>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  {t.phoneLabel}
                </p>
                <p className="font-title text-[15px] font-semibold text-light-on-surface tabular-nums">
                  {ticket.phone}
                </p>
              </div>
              {ticket.deliveryDate && (
                <div>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    {t.deliveryDateLabel}
                  </p>
                  <p className="font-title text-[15px] font-semibold text-light-on-surface tabular-nums">
                    {ticket.deliveryDate}
                  </p>
                </div>
              )}
            </div>

            {ticket.customerNote && (
              <div className="bg-light-secondary-container/60 rounded-xl px-3.5 py-2.5">
                <p className="font-label text-[11px] font-semibold text-light-on-secondary-container">
                  {t.noteLabel}
                </p>
                <p className="font-body text-[13px] text-light-on-surface mt-0.5">
                  {ticket.customerNote}
                </p>
              </div>
            )}

            <div className="bg-light-surface-container-low rounded-xl p-3.5 flex flex-col gap-1.5">
              {ticket.items.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-body text-[13px] text-light-on-surface block">
                      {item.name}
                    </span>
                    {item.proposedPrice && (
                      <span className="font-body text-[11px] text-light-secondary tabular-nums">
                        {t.proposedTag}: {item.proposedPrice} ฿/กก. (ประกาศ {item.price} ฿/กก.)
                      </span>
                    )}
                  </div>
                  <span className="font-body text-[13px] text-light-on-surface tabular-nums shrink-0">
                    {item.bags.toLocaleString('en-US')} {item.unitLabel} · ฿
                    {item.subtotal.toLocaleString('en-US')}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 mt-1 border-t border-light-outline-variant">
                <span className="font-label text-[14px] font-semibold text-light-on-surface tabular-nums">
                  {t.totalLabel(ticket.totalBags, ticket.totalKg)}
                </span>
                <span className="font-title text-[16px] font-semibold text-light-primary tabular-nums">
                  ฿{ticket.totalAmount.toLocaleString('en-US')}
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Quick Contact Actions */}
        <section className="grid grid-cols-2 gap-3">
          <a
            href="tel:020408244"
            className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-100 px-4 py-3 rounded-[10px] font-label text-[14px] font-semibold shadow-sm whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              call
            </span>
            <span>{t.callBtn}</span>
          </a>

          <button
            type="button"
            onClick={() => setShowLineModal(true)}
            className="inline-flex items-center justify-center gap-2 bg-success text-on-success hover:opacity-90 transition-opacity duration-100 px-4 py-3 rounded-[10px] font-label text-[14px] font-semibold shadow-sm whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>{t.lineBtn}</span>
          </button>
        </section>

        {/* Factory Gate Location Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-sm p-4 flex items-start gap-3">
          <span
            className="material-symbols-outlined text-[24px] text-light-primary shrink-0 mt-0.5"
            aria-hidden="true"
          >
            location_on
          </span>
          <div>
            <h2 className="font-title text-[16px] font-semibold text-light-on-surface">
              {t.locTitle}
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-0.5">
              {t.locAddr}
            </p>
            <p className="font-body text-[13px] text-light-on-surface-variant tabular-nums">
              {t.locTel}
            </p>
          </div>
        </article>

        {/* Return to Catalog & Sales Dashboard Inspection */}
        <div className="mt-auto pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onBrowseMore}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-100 px-5 py-3 rounded-[10px] font-label text-[14px] font-semibold shadow-sm whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add_shopping_cart
            </span>
            <span>{t.backBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => onInspectInDashboard(ticket.id)}
            className="inline-flex items-center justify-center gap-2 bg-light-secondary-container text-light-on-secondary-container hover:brightness-95 transition-all duration-100 px-5 py-3 rounded-[10px] font-label text-[14px] font-semibold whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              dashboard
            </span>
            <span>{t.viewInDashboard}</span>
          </button>
        </div>
      </main>

      {/* LINE OA Quick Chat Modal */}
      {showLineModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="line-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-full bg-success-container text-on-success-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    chat
                  </span>
                </span>
                <h2
                  id="line-modal-title"
                  className="font-headline text-[18px] font-semibold text-light-on-surface"
                >
                  {t.lineModalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowLineModal(false)}
                aria-label={t.closeBtn}
                className="w-8 h-8 rounded-full hover:bg-light-surface-container-low inline-flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-[13px] text-light-on-surface-variant leading-5">
              {t.lineModalDesc}
            </p>

            <div className="bg-light-surface-container-low rounded-xl p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-body text-[12px] text-light-on-surface-variant">
                  {t.lineModalIdLabel}
                </span>
                <span className="font-mono text-[14px] font-semibold text-success">
                  @siamfeedfoods
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-[12px] text-light-on-surface-variant">
                  {t.refLabel}
                </span>
                <span className="font-mono text-[14px] font-semibold text-light-primary tabular-nums">
                  {ticket.id}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopyRef}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors px-4 py-2.5 rounded-[10px] font-label text-[14px] font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? t.copiedText : t.copyRefBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowLineModal(false)}
                className="px-4 py-2.5 rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[14px] font-semibold cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
