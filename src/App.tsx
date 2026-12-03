import { useEffect, useMemo, useState } from 'react';
import { CatalogScreen } from './components/CatalogScreen';
import { CheckoutScreen, type CheckoutFormPayload } from './components/CheckoutScreen';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { SalesDashboardScreen } from './components/SalesDashboardScreen';
import { LANG_LABEL_DISPLAY, TRANSLATIONS } from './data/i18n';
import { INITIAL_LEADS } from './data/leads';
import { getInitialCart, PRODUCTS } from './data/products';
import type { AppScreen, CallbackSlot, Language, QuoteLead, QuoteStatus } from './types';

const STORAGE_KEY_LEADS = 'siamfeed_quote_leads_v2';
const STORAGE_KEY_CART = 'siamfeed_quote_cart_v2';

export default function App() {
  const [lang, setLang] = useState<Language>('th');
  const [screen, setScreen] = useState<AppScreen>('catalog');

  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CART);
      if (saved) return JSON.parse(saved) as Record<string, number>;
    } catch {
      // ignore storage errors
    }
    return getInitialCart();
  });

  const [leads, setLeads] = useState<QuoteLead[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LEADS);
      if (saved) {
        const parsed = JSON.parse(saved) as QuoteLead[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_LEADS;
  });

  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id || 'QT-25691201-042');
  const [latestTicket, setLatestTicket] = useState<QuoteLead>(leads[0] || INITIAL_LEADS[0]);

  const [customerName, setCustomerName] = useState('เจ๊นก ไก่สด ตลาดบางใหญ่');
  const [phone, setPhone] = useState('081-456-7890');
  const [lineId, setLineId] = useState('');
  const [callbackSlot, setCallbackSlot] = useState<CallbackSlot>('immediate');

  useEffect(() => {
    document.documentElement.lang = lang === 'mm' ? 'my' : lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
    } catch {
      // ignore storage errors
    }
  }, [leads]);

  const totalBagsInCart = useMemo(() => {
    let total = 0;
    for (const p of PRODUCTS) {
      total += cart[p.id] || 0;
    }
    return total;
  }, [cart]);

  const pendingLeadCount = useMemo(
    () => leads.filter((l) => l.status === 'pending').length,
    [leads]
  );

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) => {
      const current = prev[productId] || 0;
      const next = Math.max(0, Math.min(999, current + delta));
      const updated = { ...prev };
      if (next === 0) {
        delete updated[productId];
      } else {
        updated[productId] = next;
      }
      return updated;
    });
  };

  const handleSubmitQuote = (payload: CheckoutFormPayload) => {
    const nextNumber = 43 + Math.max(0, leads.length - INITIAL_LEADS.length);
    const padded = String(nextNumber).padStart(3, '0');
    const newId = `QT-25691201-${padded}`;

    const slotText = TRANSLATIONS[lang].checkout.slots[payload.callbackSlot];

    const newLead: QuoteLead = {
      id: newId,
      customer: payload.customerName,
      phone: payload.phone,
      lineId: payload.lineId,
      lang: LANG_LABEL_DISPLAY[lang],
      callbackTime: slotText,
      deliveryDate: payload.deliveryDate,
      customerNote: payload.customerNote || undefined,
      totalBags: payload.totalBags,
      totalKg: payload.totalKg,
      totalAmount: payload.totalAmount,
      status: 'pending',
      items: payload.items,
    };

    setCustomerName(payload.customerName);
    setPhone(payload.phone);
    setLineId(payload.lineId === '-' ? '' : payload.lineId);
    setCallbackSlot(payload.callbackSlot);

    setLeads((prev) => [newLead, ...prev]);
    setLatestTicket(newLead);
    setSelectedLeadId(newLead.id);
    setScreen('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateLeadStatus = (id: string, status: QuoteStatus) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (latestTicket.id === id) {
      setLatestTicket((prev) => ({ ...prev, status }));
    }
  };

  const navStrings = TRANSLATIONS[lang].nav;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface">
      {/* Clean 3-Zone Top Navigation Switcher */}
      <div className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-11 flex items-center justify-between gap-8 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setScreen('catalog')}
            className="font-headline text-[15px] font-bold tracking-tight text-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {TRANSLATIONS[lang].catalog.brandTitle}
          </button>

          <nav className="flex items-center gap-5 text-[13px] font-medium text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => setScreen('catalog')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                screen === 'catalog'
                  ? 'border-light-primary text-light-on-surface font-semibold'
                  : 'border-transparent hover:text-light-on-surface'
              }`}
            >
              {navStrings.catalogTab}
            </button>
            <button
              type="button"
              onClick={() => setScreen('checkout')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                screen === 'checkout'
                  ? 'border-light-primary text-light-on-surface font-semibold'
                  : 'border-transparent hover:text-light-on-surface'
              }`}
            >
              {navStrings.checkoutTab}
              {totalBagsInCart > 0 ? ` (${totalBagsInCart})` : ''}
            </button>
            <button
              type="button"
              onClick={() => setScreen('confirmation')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                screen === 'confirmation'
                  ? 'border-light-primary text-light-on-surface font-semibold'
                  : 'border-transparent hover:text-light-on-surface'
              }`}
            >
              {navStrings.ticketTab}
            </button>
            <button
              type="button"
              onClick={() => setScreen('dashboard')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                screen === 'dashboard'
                  ? 'border-light-primary text-light-on-surface font-semibold'
                  : 'border-transparent hover:text-light-on-surface'
              }`}
            >
              {navStrings.salesDashboard}
              {pendingLeadCount > 0 ? ` (${pendingLeadCount})` : ''}
            </button>
          </nav>

          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setScreen(screen === 'dashboard' ? 'catalog' : 'dashboard')}
              className="px-3 py-1.5 text-[12px] font-semibold rounded-[8px] bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {screen === 'dashboard' ? navStrings.customerView : navStrings.salesDashboard}
            </button>
          </div>
        </div>
      </div>

      {/* Active Screen Viewport */}
      {screen === 'catalog' && (
        <CatalogScreen
          lang={lang}
          onLangChange={setLang}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onProceedToCheckout={() => {
            setScreen('checkout');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {screen === 'checkout' && (
        <CheckoutScreen
          lang={lang}
          onLangChange={setLang}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          initialCustomerName={customerName}
          initialPhone={phone}
          initialLineId={lineId}
          initialSlot={callbackSlot}
          onBackToCatalog={() => {
            setScreen('catalog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSubmitQuote={handleSubmitQuote}
        />
      )}

      {screen === 'confirmation' && (
        <ConfirmationScreen
          lang={lang}
          onLangChange={setLang}
          ticket={latestTicket}
          onBrowseMore={() => {
            setScreen('catalog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onInspectInDashboard={(leadId) => {
            setSelectedLeadId(leadId);
            setScreen('dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {screen === 'dashboard' && (
        <SalesDashboardScreen
          leads={leads}
          selectedLeadId={selectedLeadId}
          onSelectLead={setSelectedLeadId}
          onUpdateLeadStatus={handleUpdateLeadStatus}
        />
      )}
    </div>
  );
}
