import { useMemo, useState } from 'react';
import { TRANSLATIONS } from '../data/i18n';
import { BRAND_LOGO_IMG, CATEGORY_ORDER, PDF_TERMS_TH, PRODUCTS } from '../data/products';
import type { CategoryKey, FilterCategory, Language, Product } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SafeImage } from './SafeImage';

interface CatalogScreenProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  cart: Record<string, number>;
  onUpdateQty: (productId: string, delta: number) => void;
  onProceedToCheckout: () => void;
}

const FILTER_KEYS: FilterCategory[] = [
  'all',
  'featured',
  'whole-breast',
  'wings-legs',
  'feet-offal',
  'khaosuangwang',
];

export function CatalogScreen({
  lang,
  onLangChange,
  cart,
  onUpdateQty,
  onProceedToCheckout,
}: CatalogScreenProps) {
  const t = TRANSLATIONS[lang].catalog;
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [showTerms, setShowTerms] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<CategoryKey, boolean>>({
    'whole-breast': true,
    'wings-legs': true,
    'feet-offal': true,
    khaosuangwang: true,
  });

  const summary = useMemo(() => {
    let packs = 0;
    let kg = 0;
    let total = 0;
    for (const p of PRODUCTS) {
      const q = cart[p.id] || 0;
      if (q > 0) {
        packs += q;
        kg += q * p.packKg;
        total += q * p.packKg * p.pricePerKg;
      }
    }
    return { packs, kg: Math.round(kg * 10) / 10, total: Math.round(total) };
  }, [cart]);

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === 'all' ||
        (activeCategory === 'featured' ? p.featured : p.category === activeCategory);
      const matchSearch =
        !q ||
        p.sku.toLowerCase().includes(q) ||
        p.name.th.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.name.mm.toLowerCase().includes(q) ||
        p.sizeLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const showFeaturedCarousel = activeCategory === 'all' && searchQuery.trim() === '';

  const toggleGroup = (catKey: CategoryKey) => {
    setOpenGroups((prev) => ({ ...prev, [catKey]: !prev[catKey] }));
  };

  const renderGridCard = (product: Product) => {
    const qty = cart[product.id] || 0;
    const estPackPrice = Math.round(product.packKg * product.pricePerKg);

    return (
      <article
        key={product.id}
        className={`bg-light-surface-container-lowest rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between h-full transition-shadow duration-150 ${
          qty > 0
            ? 'ring-2 ring-light-primary'
            : 'border border-light-outline-variant hover:shadow-md'
        }`}
      >
        <div className="relative aspect-[4/3] w-full bg-light-surface-container-low overflow-hidden">
          <SafeImage
            src={product.img}
            alt={product.name[lang]}
            className="w-full h-full object-cover"
          />
          {product.featured && (
            <span className="absolute top-2 left-2 bg-brand-gold text-on-brand-gold px-2 py-0.5 rounded-full font-label text-[11px] font-semibold">
              {t.featuredTag}
            </span>
          )}
        </div>

        <div className="p-3 flex flex-col gap-2 flex-1 justify-between">
          <div>
            <h3 className="font-title text-[14px] leading-5 font-semibold text-light-on-surface">
              {product.name[lang]}
            </h3>
            <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums mt-0.5">
              {product.packagingLabel[lang]} · {product.sizeLabel}
            </p>
            <p className="font-body text-[11px] leading-4 text-light-outline tabular-nums mt-0.5">
              {product.isEstimatedWeight
                ? `${t.perPackPrefix} ~${estPackPrice.toLocaleString('en-US')}฿/${product.unitLabel[lang]} (${t.estimatedNote})`
                : `${t.perPackPrefix} ${estPackPrice.toLocaleString('en-US')}฿/${product.unitLabel[lang]}`}
            </p>
          </div>

          <div className="flex items-center justify-between gap-1 pt-1">
            <span
              className={`font-headline text-[16px] leading-6 font-semibold tabular-nums whitespace-nowrap ${
                product.priceHighlight === 'green' ? 'text-success' : 'text-light-primary'
              }`}
            >
              {product.pricePerKg}
              <span className="font-body text-[12px] font-normal text-light-on-surface-variant ml-0.5">
                {t.perKg}
              </span>
            </span>

            <div
              role="group"
              aria-label={product.name[lang]}
              className="inline-flex items-center bg-light-surface-container-low rounded-full p-1 gap-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, -1)}
                disabled={qty === 0}
                aria-label={`ลดจำนวน ${product.name[lang]}`}
                className="w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center disabled:opacity-40 hover:bg-light-surface-container transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  remove
                </span>
              </button>
              <span className="font-title text-[12px] font-semibold text-light-on-surface tabular-nums w-6 text-center">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, 1)}
                aria-label={`เพิ่มจำนวน ${product.name[lang]}`}
                className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  add
                </span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-[calc(100vh-44px)] max-w-6xl mx-auto bg-light-surface flex flex-col pb-32">
      {/* Crimson-Gold Brand Hero Header */}
      <header className="bg-light-primary text-light-on-primary rounded-b-3xl shadow-md md:mx-4 md:mt-3 md:rounded-3xl">
        <div className="px-4 md:px-6 pt-4 pb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <SafeImage
              src={BRAND_LOGO_IMG}
              alt="โลโก้ไก่นำโชค สยามฟีดแอนด์ฟู้ดส์"
              fallbackIcon="storefront"
              className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold shrink-0 bg-white"
            />
            <div className="min-w-0">
              <h1 className="font-headline text-[20px] md:text-[24px] leading-7 font-semibold text-light-on-primary truncate">
                {t.brandTitle}
              </h1>
              <p className="font-body text-[12px] md:text-[13px] text-light-on-primary-container flex items-center gap-1">
                <span
                  className="material-symbols-outlined text-[15px] text-brand-gold shrink-0"
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="truncate">{t.brandSubtitle}</span>
              </p>
            </div>
          </div>

          <LanguageSwitcher lang={lang} onChange={onLangChange} />
        </div>

        {/* Price Round Info + Search Bar */}
        <div className="px-4 md:px-6 pb-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex items-center justify-between gap-2 bg-light-primary-container/70 rounded-xl px-3 py-2 md:min-w-[360px]">
            <span className="font-body text-[12px] text-light-on-primary">{t.pickupInfo}</span>
            <span className="font-label text-[11px] font-semibold bg-brand-gold text-on-brand-gold px-2 py-1 rounded-[6px] shrink-0 tabular-nums">
              {t.dateBadge}
            </span>
          </div>

          <div className="relative flex-1">
            <span
              className="material-symbols-outlined text-[18px] text-light-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full bg-light-surface-container-lowest border-0 rounded-xl pl-10 pr-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
            />
          </div>
        </div>
      </header>

      {/* Sticky Category Filter Bar */}
      <nav
        aria-label="หมวดหมู่สินค้า"
        className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
      >
        {FILTER_KEYS.map((catKey) => {
          const isSelected = activeCategory === catKey;
          const isFeatured = catKey === 'featured';
          let btnClasses = '';
          if (isFeatured) {
            btnClasses = isSelected
              ? 'bg-brand-gold text-on-brand-gold'
              : 'bg-light-secondary-container text-light-on-secondary-container hover:brightness-95';
          } else {
            btnClasses = isSelected
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low';
          }

          return (
            <button
              key={catKey}
              type="button"
              onClick={() => setActiveCategory(catKey)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${btnClasses}`}
            >
              {isFeatured && (
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  star
                </span>
              )}
              <span>{t.chips[catKey]}</span>
            </button>
          );
        })}
      </nav>

      <main className="px-4 pt-4 flex flex-col gap-5 flex-1">
        {/* Collapsible Official Terms Card (from PDF) */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => setShowTerms((v) => !v)}
            aria-expanded={showTerms}
            className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
                aria-hidden="true"
              >
                description
              </span>
              <div className="min-w-0">
                <p className="font-title text-[14px] font-semibold text-light-on-surface truncate">
                  {t.termsToggleTitle}
                </p>
                <p className="font-body text-[12px] text-light-on-surface-variant truncate">
                  {t.termsToggleSubtitle}
                </p>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            >
              {showTerms ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          {showTerms && (
            <div className="px-4 pb-3.5 pt-2 border-t border-light-outline-variant bg-light-surface-container-low/60">
              <ul className="flex flex-col gap-1.5 font-body text-[12px] text-light-on-surface-variant leading-5">
                {PDF_TERMS_TH.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="text-light-primary font-bold" aria-hidden="true">
                      •
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Featured Cuts Carousel */}
        {showFeaturedCarousel && (
          <section aria-labelledby="featured-heading" className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="featured-heading"
                className="font-headline text-[18px] md:text-[20px] leading-7 font-semibold text-light-on-surface flex items-center gap-1.5"
              >
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary"
                  aria-hidden="true"
                >
                  local_fire_department
                </span>
                <span>{t.dropsHeading}</span>
              </h2>
              <span className="font-body text-[12px] text-light-on-surface-variant shrink-0">
                {t.dropsSub}
              </span>
            </div>

            <div className="grid grid-flow-col auto-cols-[172px] md:grid-flow-row md:grid-cols-5 gap-3 overflow-x-auto no-scrollbar pb-1">
              {featuredProducts.map((product) => {
                const qty = cart[product.id] || 0;
                return (
                  <article
                    key={`featured-${product.id}`}
                    className={`bg-light-surface-container-lowest rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between transition-shadow ${
                      qty > 0 ? 'ring-2 ring-light-primary' : 'border border-light-outline-variant'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-light-surface-container-low overflow-hidden">
                      <SafeImage
                        src={product.img}
                        alt={product.name[lang]}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 bg-brand-gold text-on-brand-gold px-2 py-0.5 rounded-full font-label text-[11px] font-semibold">
                        {t.featuredTag}
                      </span>
                    </div>

                    <div className="p-2.5 flex flex-col gap-1.5 flex-1 justify-between">
                      <div>
                        <h3 className="font-title text-[13px] leading-5 font-semibold text-light-on-surface line-clamp-2">
                          {product.name[lang]}
                        </h3>
                        <p className="font-body text-[11px] text-light-on-surface-variant tabular-nums">
                          {product.packagingLabel[lang]} · {product.sizeLabel}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span
                          className={`font-headline text-[16px] font-semibold tabular-nums ${
                            product.priceHighlight === 'green'
                              ? 'text-success'
                              : 'text-light-primary'
                          }`}
                        >
                          {product.pricePerKg}{' '}
                          <span className="font-body text-[11px] font-normal text-light-on-surface-variant">
                            {t.perKg}
                          </span>
                        </span>

                        <div className="flex items-center gap-1.5">
                          {qty > 0 && (
                            <span className="font-mono text-[12px] font-semibold text-light-primary tabular-nums">
                              ×{qty}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`เพิ่ม ${product.name[lang]}`}
                            className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Collapsible Category Product Grids */}
        {filteredProducts.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-8 text-center shadow-sm flex flex-col items-center gap-3">
            <span
              className="material-symbols-outlined text-4xl text-light-outline"
              aria-hidden="true"
            >
              search_off
            </span>
            <p className="font-body text-[14px] text-light-on-surface-variant">{t.emptyText}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-[10px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {t.resetFilterBtn}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {CATEGORY_ORDER.map((catKey) => {
              const groupItems = filteredProducts.filter((p) => p.category === catKey);
              if (groupItems.length === 0) return null;

              const isOpen =
                activeCategory !== 'all' || searchQuery.trim() !== '' || openGroups[catKey];

              return (
                <section key={catKey} className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => toggleGroup(catKey)}
                    aria-expanded={isOpen}
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl px-4 py-3 shadow-sm flex items-center justify-between gap-2 text-left hover:bg-light-surface-container-low/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <h2 className="font-headline text-[16px] font-semibold text-light-on-surface">
                        {t.categories[catKey]}
                      </h2>
                      <span className="font-body text-[12px] text-light-on-surface-variant tabular-nums shrink-0">
                        · {groupItems.length} {t.itemsUnit}
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-[22px] text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 items-stretch">
                      {groupItems.map(renderGridCard)}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </main>

      {/* Floating Bottom Quote Summary Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 flex justify-center pointer-events-none px-4 pb-3">
        <div className="w-full max-w-md md:max-w-2xl bg-light-on-surface text-light-surface-container-lowest rounded-2xl px-4 py-3 flex items-center justify-between gap-3 pointer-events-auto shadow-xl">
          <div className="min-w-0">
            <p className="font-body text-[12px] text-light-outline-variant tabular-nums truncate">
              {summary.packs > 0
                ? `${t.selectedPrefix} ${summary.packs.toLocaleString('en-US')} ${t.packsUnit} (${summary.kg.toLocaleString('en-US')} ${t.kgUnit})`
                : t.selectAtLeastOne}
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-headline text-[20px] font-semibold text-brand-gold tabular-nums leading-tight">
                ฿{summary.total.toLocaleString('en-US')}
              </p>
              {summary.packs > 0 && (
                <span className="hidden sm:inline font-body text-[11px] text-light-outline-variant truncate">
                  · {t.moqHint(summary.kg)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onProceedToCheckout}
            disabled={summary.packs === 0}
            className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 transition-colors duration-100 px-5 py-3 rounded-[10px] font-label text-[14px] font-semibold shrink-0 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              request_quote
            </span>
            <span>{t.checkoutLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
