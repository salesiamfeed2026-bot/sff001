import { useMemo, useState } from 'react';
import { BRAND_LOGO_IMG } from '../data/products';
import type { QuoteLead, QuoteStatus } from '../types';
import { SafeImage } from './SafeImage';

interface SalesDashboardScreenProps {
  leads: QuoteLead[];
  selectedLeadId: string;
  onSelectLead: (id: string) => void;
  onUpdateLeadStatus: (id: string, status: QuoteStatus) => void;
}

const STATUS_META: Record<QuoteStatus, { label: string; cls: string; icon: string }> = {
  pending: {
    label: 'รอติดต่อกลับ',
    cls: 'bg-light-secondary-container text-light-on-secondary-container',
    icon: 'schedule',
  },
  contacted: {
    label: 'ติดต่อแล้ว',
    cls: 'bg-brand-gold/30 text-on-brand-gold',
    icon: 'call',
  },
  closed: {
    label: 'ยืนยันสั่งซื้อ',
    cls: 'bg-success-container text-on-success-container',
    icon: 'check_circle',
  },
};

export function SalesDashboardScreen({
  leads,
  selectedLeadId,
  onSelectLead,
  onUpdateLeadStatus,
}: SalesDashboardScreenProps) {
  const [activeStatus, setActiveStatus] = useState<'all' | QuoteStatus>('all');
  const [query, setQuery] = useState('');

  const kpis = useMemo(() => {
    let pendingCount = 0;
    let totalBags = 0;
    let totalKg = 0;
    let totalAmount = 0;
    for (const lead of leads) {
      if (lead.status === 'pending') pendingCount += 1;
      totalBags += lead.totalBags;
      totalKg += lead.totalKg;
      totalAmount += lead.totalAmount;
    }
    return {
      totalCount: leads.length,
      pendingCount,
      totalBags,
      totalKg: Math.round(totalKg * 10) / 10,
      totalAmount,
    };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      const matchStatus = activeStatus === 'all' || l.status === activeStatus;
      const matchQuery =
        !q ||
        l.id.toLowerCase().includes(q) ||
        l.customer.toLowerCase().includes(q) ||
        l.phone.includes(q);
      return matchStatus && matchQuery;
    });
  }, [leads, activeStatus, query]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || filteredLeads[0] || leads[0],
    [leads, selectedLeadId, filteredLeads]
  );

  return (
    <div className="min-h-[calc(100vh-44px)] flex flex-col bg-light-surface">
      {/* Top Header */}
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <SafeImage
              src={BRAND_LOGO_IMG}
              alt="โลโก้ไก่นำโชค สยามฟีดแอนด์ฟู้ดส์"
              fallbackIcon="storefront"
              className="w-11 h-11 rounded-full object-cover border border-light-outline-variant shrink-0 bg-white"
            />
            <div className="min-w-0">
              <h1 className="font-headline text-[20px] md:text-[24px] leading-tight font-semibold text-light-on-surface truncate">
                แดชบอร์ดคำขอเสนอราคา (ฝ่ายขาย)
              </h1>
              <p className="font-body text-[12px] text-light-on-surface-variant truncate">
                บริษัท สยามฟีดแอนด์ฟู้ด จำกัด · ประกาศราคาวันที่ 1–15 ธันวาคม 2569 (ประกาศ 23 พ.ย. 2569)
              </p>
            </div>
          </div>

          <div className="bg-light-secondary-container text-light-on-secondary-container px-3.5 py-1.5 rounded-[10px] text-right shrink-0">
            <span className="font-label text-[11px] font-semibold block">
              ผู้จัดการฝ่ายขายไก่สดภายในประเทศ
            </span>
            <span className="font-label text-[14px] font-semibold">นรินทร์ ยุรยาตร์สัมพันธ์</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-4 md:px-6 py-6 flex flex-col gap-6 flex-1">
        {/* KPI Summary Row */}
        <section
          aria-label="สรุปภาพรวมคำขอเสนอราคา"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch"
        >
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-body text-[14px] text-light-on-surface-variant">
                คำขอเสนอราคารอบนี้
              </span>
              <span
                className="material-symbols-outlined text-[24px] text-light-primary"
                aria-hidden="true"
              >
                request_quote
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <p className="font-headline text-[36px] leading-[44px] font-bold text-light-on-surface tabular-nums">
                {kpis.totalCount}
              </p>
              <span className="font-body text-[12px] text-success font-medium tabular-nums">
                รอติดต่อกลับ {kpis.pendingCount} ราย
              </span>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-body text-[14px] text-light-on-surface-variant">
                ปริมาณสินค้าที่ลูกค้าเสนอ
              </span>
              <span
                className="material-symbols-outlined text-[24px] text-light-secondary"
                aria-hidden="true"
              >
                scale
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <p className="font-headline text-[36px] leading-[44px] font-bold text-light-on-surface tabular-nums">
                {kpis.totalKg.toLocaleString('en-US')}
              </p>
              <span className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                กก. ({kpis.totalBags.toLocaleString('en-US')} ถุง/แพ็ค)
              </span>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-body text-[14px] text-light-on-surface-variant">
                มูลค่าประมาณการรวม
              </span>
              <span
                className="material-symbols-outlined text-[24px] text-success"
                aria-hidden="true"
              >
                payments
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <p className="font-headline text-[36px] leading-[44px] font-bold text-light-primary tabular-nums">
                ฿{kpis.totalAmount.toLocaleString('en-US')}
              </p>
              <span className="font-body text-[12px] text-light-on-surface-variant">
                Credit term 2 วัน
              </span>
            </div>
          </article>
        </section>

        {/* Filter & Search Toolbar */}
        <section className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: `ทั้งหมด (${leads.length})` },
                { key: 'pending', label: 'รอติดต่อกลับ' },
                { key: 'contacted', label: 'ติดต่อแล้ว' },
                { key: 'closed', label: 'ยืนยันสั่งซื้อ' },
              ] as const
            ).map((chip) => {
              const active = activeStatus === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setActiveStatus(chip.key)}
                  aria-pressed={active}
                  className={`inline-flex items-center px-4 py-2 rounded-full font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-80">
            <span
              className="material-symbols-outlined text-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่อร้าน, เบอร์โทร, เลขที่ QT..."
              aria-label="ค้นหาคำขอเสนอราคา"
              className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-[10px] pl-10 pr-3 py-2 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
            />
          </div>
        </section>

        {/* Master-Detail Split Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Leads Table (7 cols) */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="font-label text-[14px] font-semibold text-light-on-surface-variant px-4 py-3">
                    เลขที่ / ลูกค้า
                  </th>
                  <th className="font-label text-[14px] font-semibold text-light-on-surface-variant px-3 py-3">
                    ปริมาณ
                  </th>
                  <th className="font-label text-[14px] font-semibold text-light-on-surface-variant px-3 py-3 text-right">
                    ประมาณการ
                  </th>
                  <th className="font-label text-[14px] font-semibold text-light-on-surface-variant px-4 py-3 text-right">
                    สถานะ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center">
                      <p className="font-body text-[14px] text-light-on-surface-variant">
                        ไม่พบรายการคำขอเสนอราคาที่ตรงกับเงื่อนไข
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStatus('all');
                          setQuery('');
                        }}
                        className="mt-2 font-label text-[13px] font-semibold text-light-primary hover:underline cursor-pointer"
                      >
                        ล้างตัวกรอง
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const isSelected = selectedLead?.id === lead.id;
                    const st = STATUS_META[lead.status];
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => onSelectLead(lead.id)}
                        className={`cursor-pointer transition-colors duration-100 ${
                          isSelected
                            ? 'bg-light-surface-container-low'
                            : 'hover:bg-light-surface-container-low/60'
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2 text-[12px]">
                            <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
                              {lead.id}
                            </span>
                            <span aria-hidden="true" className="text-light-outline">
                              ·
                            </span>
                            <span className="font-label text-[12px] text-light-on-surface-variant">
                              {lead.lang}
                            </span>
                          </div>
                          <p className="font-title text-[15px] font-semibold text-light-on-surface">
                            {lead.customer}
                          </p>
                          <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                            {lead.phone}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-body text-[14px] text-light-on-surface tabular-nums">
                            {lead.totalKg.toLocaleString('en-US')} กก.
                          </p>
                          <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                            {lead.totalBags.toLocaleString('en-US')} ถุง/แพ็ค
                          </p>
                        </td>
                        <td className="px-3 py-3 text-right">
                          <p className="font-title text-[16px] font-semibold text-light-on-surface tabular-nums">
                            ฿{lead.totalAmount.toLocaleString('en-US')}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-[11px] font-semibold whitespace-nowrap ${st.cls}`}
                          >
                            <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                              {st.icon}
                            </span>
                            <span>{st.label}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Right: Selected Lead Inspector (5 cols) */}
          {selectedLead && (
            <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-light-outline-variant">
                <div>
                  <span className="font-mono text-[14px] font-semibold text-light-primary tabular-nums">
                    {selectedLead.id}
                  </span>
                  <h2 className="font-headline text-[22px] leading-snug font-semibold text-light-on-surface">
                    {selectedLead.customer}
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-label text-[11px] font-semibold shrink-0 whitespace-nowrap ${
                    STATUS_META[selectedLead.status].cls
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                    {STATUS_META[selectedLead.status].icon}
                  </span>
                  <span>{STATUS_META[selectedLead.status].label}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    เบอร์โทรศัพท์
                  </p>
                  <a
                    href={`tel:${selectedLead.phone.replace(/[^0-9]/g, '')}`}
                    className="font-title text-[16px] font-semibold text-light-on-surface hover:text-light-primary tabular-nums"
                  >
                    {selectedLead.phone}
                  </a>
                </div>
                <div>
                  <p className="font-body text-[12px] text-light-on-surface-variant">LINE ID</p>
                  <p className="font-title text-[16px] font-semibold text-light-on-surface">
                    {selectedLead.lineId}
                  </p>
                </div>
                <div>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    เวลาสะดวกติดต่อ
                  </p>
                  <p className="font-body text-[14px] text-light-on-surface">
                    {selectedLead.callbackTime}
                  </p>
                </div>
                <div>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    วันที่ขอรับ/จัดส่ง
                  </p>
                  <p className="font-body text-[14px] text-light-on-surface tabular-nums">
                    {selectedLead.deliveryDate || '-'}
                  </p>
                </div>
              </div>

              {selectedLead.customerNote && (
                <div className="bg-light-secondary-container/50 rounded-xl px-3.5 py-2.5">
                  <p className="font-label text-[12px] font-semibold text-light-on-secondary-container">
                    ข้อเสนอ / หมายเหตุลูกค้า
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface mt-0.5">
                    {selectedLead.customerNote}
                  </p>
                </div>
              )}

              <div className="bg-light-surface-container-low rounded-xl p-3.5 flex flex-col gap-2.5">
                <h3 className="font-label text-[14px] font-semibold text-light-on-surface">
                  รายการสินค้าที่ขอเสนอราคา
                </h3>
                {selectedLead.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-body text-[14px] text-light-on-surface">{item.name}</p>
                      <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                        {item.packaging} · {item.size} · {item.bags} {item.unitLabel} ({item.kg}{' '}
                        กก.) × {item.proposedPrice ?? item.price} บาท/กก.
                      </p>
                      {item.proposedPrice && (
                        <p className="font-body text-[11px] text-light-secondary tabular-nums">
                          ลูกค้าเสนอ {item.proposedPrice} บาท/กก. (ราคาประกาศ {item.price} บาท/กก.)
                        </p>
                      )}
                    </div>
                    <p className="font-label text-[14px] font-semibold text-light-on-surface tabular-nums shrink-0">
                      ฿{item.subtotal.toLocaleString('en-US')}
                    </p>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2.5 border-t border-light-outline-variant">
                  <span className="font-label text-[14px] font-semibold text-light-on-surface tabular-nums">
                    รวม {selectedLead.totalBags.toLocaleString('en-US')} ถุง/แพ็ค (
                    {selectedLead.totalKg.toLocaleString('en-US')} กก.)
                  </span>
                  <span className="font-headline text-[24px] font-semibold text-light-primary tabular-nums">
                    ฿{selectedLead.totalAmount.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onUpdateLeadStatus(selectedLead.id, 'contacted')}
                  disabled={selectedLead.status === 'contacted'}
                  className="inline-flex items-center justify-center gap-2 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low disabled:opacity-50 px-3 py-3 rounded-[10px] font-label text-[14px] font-semibold transition-colors duration-100 whitespace-nowrap cursor-pointer disabled:cursor-default"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    call
                  </span>
                  <span>บันทึกว่าติดต่อแล้ว</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateLeadStatus(selectedLead.id, 'closed')}
                  disabled={selectedLead.status === 'closed'}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 px-3 py-3 rounded-[10px] font-label text-[14px] font-semibold transition-colors duration-100 whitespace-nowrap cursor-pointer disabled:cursor-default"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>ปิดการขาย</span>
                </button>
              </div>
            </aside>
          )}
        </section>
      </main>
    </div>
  );
}
