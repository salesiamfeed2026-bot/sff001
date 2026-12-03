import type { CallbackSlot, CategoryKey, FilterCategory, Language } from '../types';

export interface AppStrings {
  nav: {
    customerView: string;
    salesDashboard: string;
    catalogTab: string;
    checkoutTab: string;
    ticketTab: string;
  };
  catalog: {
    brandTitle: string;
    brandSubtitle: string;
    pickupInfo: string;
    dateBadge: string;
    searchPlaceholder: string;
    dropsHeading: string;
    dropsSub: string;
    chips: Record<FilterCategory, string>;
    categories: Record<CategoryKey, string>;
    itemsUnit: string;
    perKg: string;
    perPackPrefix: string;
    bahtPerKgUnit: string;
    featuredTag: string;
    estimatedNote: string;
    termsToggleTitle: string;
    termsToggleSubtitle: string;
    emptyText: string;
    resetFilterBtn: string;
    selectedPrefix: string;
    packsUnit: string;
    kgUnit: string;
    moqHint: (kg: number) => string;
    checkoutLabel: string;
    selectAtLeastOne: string;
  };
  checkout: {
    pageTitle: string;
    pageSubtitle: string;
    itemsHeading: (count: number) => string;
    editLink: string;
    proposedPriceLabel: string;
    proposedPricePlaceholder: string;
    totalSummary: (packs: number, kg: number) => string;
    moqStatusMet: string;
    moqStatusUnder: (kg: number) => string;
    pickupHeading: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    lineIdLabel: string;
    lineIdPlaceholder: string;
    deliveryDateLabel: string;
    deliveryDateHint: string;
    customerNoteLabel: string;
    customerNotePlaceholder: string;
    callbackLabel: string;
    slots: Record<CallbackSlot, string>;
    noticeText: string;
    ctaSubmit: (totalFormatted: string) => string;
    validationError: string;
    emptyCartTitle: string;
    emptyCartDesc: string;
    backToCatalog: string;
  };
  confirmation: {
    pageTitle: string;
    companyName: string;
    refLabel: string;
    statusBadge: string;
    nextStepLabel: string;
    nextStepValue: string;
    dateLabel: string;
    dateValue: string;
    contactLabel: string;
    phoneLabel: string;
    deliveryDateLabel: string;
    noteLabel: string;
    totalLabel: (packs: number, kg: number) => string;
    proposedTag: string;
    callBtn: string;
    lineBtn: string;
    lineModalTitle: string;
    lineModalDesc: string;
    lineModalIdLabel: string;
    copyRefBtn: string;
    copiedText: string;
    closeBtn: string;
    locTitle: string;
    locAddr: string;
    locTel: string;
    backBtn: string;
    viewInDashboard: string;
  };
}

export const TRANSLATIONS: Record<Language, AppStrings> = {
  th: {
    nav: {
      customerView: 'หน้าร้านสั่งซื้อ (ลูกค้า)',
      salesDashboard: 'แดชบอร์ดฝ่ายขาย',
      catalogTab: 'เลือกสินค้า',
      checkoutTab: 'เสนอใบขอราคา',
      ticketTab: 'ใบคำขอเสนอราคา',
    },
    catalog: {
      brandTitle: 'สยามฟีดแอนด์ฟู้ดส์',
      brandSubtitle: 'ประกาศราคาชิ้นส่วนไก่ชำแหละ · รอบ 1–15 ธ.ค. 2569',
      pickupInfo: 'ขั้นต่ำ 800 กก. (+/-10%) · ส่ง จ.–ศ. · แจ้ง PO ล่วงหน้า 3 วัน',
      dateBadge: '1–15 ธ.ค. 2569',
      searchPlaceholder: 'ค้นหาสินค้า เช่น อกเดี่ยว, ปีกกลาง, น่อง, เขาสวนกวาง...',
      dropsHeading: 'รายการเด่นประจำรอบ 1–15 ธ.ค.',
      dropsSub: 'ราคาประกาศ ณ 23 พ.ย. 2569',
      chips: {
        all: 'ทั้งหมด',
        featured: 'รายการแนะนำ',
        'whole-breast': 'ทั้งตัว & อก/สันใน',
        'wings-legs': 'ปีก น่อง สะโพก',
        'feet-offal': 'ขา โครง เครื่องใน',
        khaosuangwang: 'ไก่ย่างเขาสวนกวาง',
      },
      categories: {
        'whole-breast': 'ไก่ทั้งตัว & เนื้ออก / สันใน',
        'wings-legs': 'ปีก, น่อง และสะโพก',
        'feet-offal': 'ขา, ข้อ, โครง, เครื่องใน & ไก่สับ',
        khaosuangwang: 'ไก่ย่างเขาสวนกวาง (หมัก / ไม่หมัก)',
      },
      itemsUnit: 'รายการ',
      perKg: '฿/กก.',
      perPackPrefix: 'ประมาณ',
      bahtPerKgUnit: 'บาท/กก.',
      featuredTag: 'แนะนำ',
      estimatedNote: 'ชั่งน้ำหนักจริงหน้างาน',
      termsToggleTitle: 'เงื่อนไขการสั่งซื้อและประกาศราคา (1–15 ธ.ค. 2569)',
      termsToggleSubtitle: 'ยืนราคา 15 วัน · อายุสินค้า 7 วัน · Credit term 2 วัน',
      emptyText: 'ไม่พบสินค้าที่ค้นหา',
      resetFilterBtn: 'แสดงสินค้าทั้งหมด',
      selectedPrefix: 'เลือกแล้ว',
      packsUnit: 'แพ็ค/ถุง',
      kgUnit: 'กก.',
      moqHint: (kg) =>
        kg >= 720
          ? 'ครบเกณฑ์ขั้นต่ำรอบจัดส่ง (800 กก. +/-10%)'
          : `ขั้นต่ำต่อรอบ 800 กก. (ขาดอีก ${(800 - kg).toLocaleString('en-US')} กก.)`,
      checkoutLabel: 'สรุปและเสนอคำขอ',
      selectAtLeastOne: 'เลือกสินค้าเพื่อเสนอขอใบเสนอราคา',
    },
    checkout: {
      pageTitle: 'ใบเสนอราคา / เสนอรายการสั่งซื้อ',
      pageSubtitle: 'ประกาศราคา 1–15 ธ.ค. 2569 · สยามฟีดแอนด์ฟู้ดส์',
      itemsHeading: (count) => `รายการสินค้าที่เสนอขอ (${count} รายการ)`,
      editLink: 'แก้ไขรายการ',
      proposedPriceLabel: 'ราคาที่ลูกค้าเสนอ (บาท/กก.)',
      proposedPricePlaceholder: 'ระบุถ้าต้องการต่อรอง',
      totalSummary: (packs, kg) =>
        `รวม ${packs.toLocaleString('en-US')} ถุง/แพ็ค (ประมาณ ${kg.toLocaleString('en-US')} กก.)`,
      moqStatusMet: 'ถึงเกณฑ์ปริมาณขั้นต่ำต่อรอบ (800 กก. +/-10%)',
      moqStatusUnder: (kg) =>
        `หมายเหตุ: ปริมาณขั้นต่ำต่อรอบตามประกาศคือ 800 กก. +/-10% (ปัจจุบัน ${kg.toLocaleString('en-US')} กก.)`,
      pickupHeading: 'ข้อมูลติดต่อและเงื่อนไขที่ลูกค้าเสนอ',
      customerNameLabel: 'ชื่อร้านค้า / บริษัท / ผู้ติดต่อ',
      customerNamePlaceholder: 'ระบุชื่อร้านค้าหรือผู้ติดต่อ',
      phoneLabel: 'เบอร์โทรศัพท์',
      phonePlaceholder: '08X-XXX-XXXX',
      lineIdLabel: 'LINE ID (ถ้ามี)',
      lineIdPlaceholder: '@ร้านค้าหรือไอดีไลน์',
      deliveryDateLabel: 'วันที่ต้องการรับ/จัดส่งสินค้า',
      deliveryDateHint: 'รอบจัดส่ง จันทร์–ศุกร์ (แจ้ง PO ล่วงหน้า 3 วัน ก่อน 12.00 น.)',
      customerNoteLabel: 'หมายเหตุ / ข้อเสนอเพิ่มเติมถึงฝ่ายขาย',
      customerNotePlaceholder: 'เช่น ต้องการคัดไซส์เฉพาะ, ขอราคาพิเศษปริมาณมาก, ช่องทางส่งมอบ...',
      callbackLabel: 'ช่วงเวลาที่สะดวกให้ฝ่ายขายติดต่อกลับ',
      slots: {
        immediate: 'ติดต่อทันที',
        morning: '10:00–12:00',
        afternoon: '13:00–16:00',
      },
      noticeText:
        'ยังไม่ต้องชำระเงินในขั้นตอนนี้ (Credit term 2 วันหลังตรวจรับสินค้า) ฝ่ายขายจะติดต่อกลับเพื่อยืนยันราคาและรอบจัดส่ง จ.–ศ.',
      ctaSubmit: (totalFormatted) => `ส่งใบเสนอราคาให้ฝ่ายขาย (฿${totalFormatted})`,
      validationError: 'กรุณากรอกชื่อร้านค้าและเบอร์โทรศัพท์ให้ครบถ้วน',
      emptyCartTitle: 'ยังไม่มีรายการสินค้าที่เลือก',
      emptyCartDesc: 'กรุณากลับไปเลือกชิ้นส่วนไก่ที่หน้าร้านก่อนส่งคำขอเสนอราคา',
      backToCatalog: 'กลับไปเลือกสินค้า',
    },
    confirmation: {
      pageTitle: 'ยืนยันคำขอเสนอราคา',
      companyName: 'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด',
      refLabel: 'เลขที่ใบขอเสนอราคา',
      statusBadge: 'ส่งคำขอแล้ว',
      nextStepLabel: 'ขั้นตอนถัดไป',
      nextStepValue: 'ฝ่ายขายติดต่อกลับเพื่อยืนยัน PO และคิวจัดส่ง',
      dateLabel: 'รอบประกาศราคา',
      dateValue: '1–15 ธ.ค. 2569',
      contactLabel: 'ผู้ติดต่อ',
      phoneLabel: 'เบอร์โทรติดต่อกลับ',
      deliveryDateLabel: 'วันที่ขอรับ/จัดส่ง',
      noteLabel: 'ข้อเสนอ / หมายเหตุลูกค้า',
      totalLabel: (packs, kg) =>
        `ประมาณการ ${packs.toLocaleString('en-US')} ถุง/แพ็ค (${kg.toLocaleString('en-US')} กก.)`,
      proposedTag: 'เสนอราคา',
      callBtn: 'โทรหาฝ่ายขาย',
      lineBtn: 'แชท LINE',
      lineModalTitle: 'ติดต่อฝ่ายขายผ่าน LINE OA',
      lineModalDesc:
        'เพิ่มเพื่อน @siamfeedfoods แล้วส่งเลขที่ใบขอเสนอราคาให้แอดมินเพื่อยืนยัน PO และรอบส่งมอบ',
      lineModalIdLabel: 'LINE Official Account',
      copyRefBtn: 'คัดลอกเลขที่คำขอ',
      copiedText: 'คัดลอกแล้ว',
      closeBtn: 'ปิดหน้าต่าง',
      locTitle: 'ที่ตั้งโรงงานสยามฟีดแอนด์ฟู้ดส์',
      locAddr: '85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140',
      locTel: 'โทร. 02-0408244 FAX. 02-0408244 ต่อ 206 • จัดส่ง จ.–ศ.',
      backBtn: 'กลับไปเลือกสินค้าเพิ่มเติม',
      viewInDashboard: 'ดูรายการนี้ในแดชบอร์ดฝ่ายขาย',
    },
  },
  en: {
    nav: {
      customerView: 'Customer Catalog',
      salesDashboard: 'Sales Dashboard',
      catalogTab: 'Catalog',
      checkoutTab: 'Quote Proposal',
      ticketTab: 'Quote Ticket',
    },
    catalog: {
      brandTitle: 'Siam Feed & Foods',
      brandSubtitle: 'Wholesale Poultry Price List · 1–15 Dec 2026',
      pickupInfo: 'MOQ 800 kg (+/-10%) · Mon–Fri Delivery · 3-Day PO Lead Time',
      dateBadge: '1–15 Dec 2026',
      searchPlaceholder: 'Search cuts e.g. breast, mid wing, drumstick, Khao Suan Kwang...',
      dropsHeading: 'Featured Cuts (1–15 Dec Round)',
      dropsSub: 'Announced 23 Nov 2026',
      chips: {
        all: 'All',
        featured: 'Featured',
        'whole-breast': 'Whole & Breast',
        'wings-legs': 'Wings & Legs',
        'feet-offal': 'Feet & Offal',
        khaosuangwang: 'Khao Suan Kwang',
      },
      categories: {
        'whole-breast': 'Whole Chicken, Breast & Tenderloin',
        'wings-legs': 'Wings, Drumsticks & Thighs',
        'feet-offal': 'Feet, Bones, Offal & Curry Cut',
        khaosuangwang: 'Khao Suan Kwang Grilled Chicken Cuts',
      },
      itemsUnit: 'items',
      perKg: '฿/kg',
      perPackPrefix: 'Est.',
      bahtPerKgUnit: 'THB/kg',
      featuredTag: 'Featured',
      estimatedNote: 'Weighed at dispatch',
      termsToggleTitle: 'Price List Terms & Conditions (1–15 Dec 2026)',
      termsToggleSubtitle: '15-day price lock · 7-day shelf life · 2-day credit term',
      emptyText: 'No matching products found',
      resetFilterBtn: 'Show all cuts',
      selectedPrefix: 'Selected',
      packsUnit: 'packs',
      kgUnit: 'kg',
      moqHint: (kg) =>
        kg >= 720
          ? 'Meets round MOQ (800 kg +/-10%)'
          : `Round MOQ 800 kg (${(800 - kg).toLocaleString('en-US')} kg more)`,
      checkoutLabel: 'Prepare Proposal',
      selectAtLeastOne: 'Select cuts to propose a quote',
    },
    checkout: {
      pageTitle: 'Quote Proposal / Inquiry',
      pageSubtitle: '1–15 Dec 2026 Price Round · Siam Feed & Foods',
      itemsHeading: (count) => `Proposed Items (${count} ${count === 1 ? 'item' : 'items'})`,
      editLink: 'Edit Items',
      proposedPriceLabel: 'Proposed Price (THB/kg)',
      proposedPricePlaceholder: 'Optional offer',
      totalSummary: (packs, kg) =>
        `Total ${packs.toLocaleString('en-US')} packs (Est. ${kg.toLocaleString('en-US')} kg)`,
      moqStatusMet: 'Meets round MOQ requirement (800 kg +/-10%)',
      moqStatusUnder: (kg) =>
        `Note: Standard round MOQ is 800 kg +/-10% (currently ${kg.toLocaleString('en-US')} kg)`,
      pickupHeading: 'Contact & Proposal Terms',
      customerNameLabel: 'Shop / Company / Contact Name',
      customerNamePlaceholder: 'Enter shop or contact name',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '08X-XXX-XXXX',
      lineIdLabel: 'LINE ID (Optional)',
      lineIdPlaceholder: '@shop or LINE ID',
      deliveryDateLabel: 'Requested Delivery / Pickup Date',
      deliveryDateHint: 'Mon–Fri delivery (Confirm PO 3 days prior before 12:00)',
      customerNoteLabel: 'Proposal Notes / Special Requests',
      customerNotePlaceholder: 'Size preference, volume pricing inquiry, delivery gate...',
      callbackLabel: 'Preferred Callback Window',
      slots: {
        immediate: 'Call Now',
        morning: '10:00–12:00',
        afternoon: '13:00–16:00',
      },
      noticeText:
        'No upfront payment required (Credit term: 2 days after delivery inspection). Sales will confirm pricing and Mon–Fri dispatch.',
      ctaSubmit: (totalFormatted) => `Submit Quote Proposal (฿${totalFormatted})`,
      validationError: 'Please enter both contact name and phone number',
      emptyCartTitle: 'Your quote proposal is empty',
      emptyCartDesc: 'Please select chicken cuts from the catalog before submitting a quote proposal.',
      backToCatalog: 'Browse Catalog',
    },
    confirmation: {
      pageTitle: 'Quote Proposal Submitted',
      companyName: 'Siam Feed & Foods Co., Ltd.',
      refLabel: 'Quote Reference No.',
      statusBadge: 'Submitted',
      nextStepLabel: 'Next Step',
      nextStepValue: 'Sales will review and confirm PO & dispatch schedule',
      dateLabel: 'Price Round',
      dateValue: '1–15 Dec 2026',
      contactLabel: 'Contact Person',
      phoneLabel: 'Callback Phone',
      deliveryDateLabel: 'Requested Date',
      noteLabel: 'Customer Proposal Notes',
      totalLabel: (packs, kg) =>
        `Est. ${packs.toLocaleString('en-US')} packs (${kg.toLocaleString('en-US')} kg)`,
      proposedTag: 'Offered',
      callBtn: 'Call Sales',
      lineBtn: 'LINE Chat',
      lineModalTitle: 'Contact Sales via LINE OA',
      lineModalDesc:
        'Add @siamfeedfoods on LINE and share your quote reference number to confirm PO and dispatch.',
      lineModalIdLabel: 'LINE Official Account',
      copyRefBtn: 'Copy Reference No.',
      copiedText: 'Copied',
      closeBtn: 'Close',
      locTitle: 'Siam Feed & Foods Factory',
      locAddr: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
      locTel: 'Tel. 02-0408244 FAX. 02-0408244 ext. 206 • Mon–Fri Delivery',
      backBtn: 'Browse More Products',
      viewInDashboard: 'Inspect in Sales Dashboard',
    },
  },
  mm: {
    nav: {
      customerView: 'ဖောက်သည် အော်ဒါစာမျက်နှာ',
      salesDashboard: 'အရောင်းဌာန ဒက်ရှ်ဘုတ်',
      catalogTab: 'ကုန်ပစ္စည်းများ',
      checkoutTab: 'ဈေးနှုန်းတင်ပြချက်',
      ticketTab: 'ဈေးနှုန်းတောင်းဆိုလွှာ',
    },
    catalog: {
      brandTitle: 'Siam Feed & Foods',
      brandSubtitle: 'ကြက်သားအစိတ်အပိုင်းဈေးနှုန်း · ၁–၁၅ ဒီဇင်ဘာ ၂၀၂၆',
      pickupInfo: 'အနည်းဆုံး 800 kg (+/-10%) · တနင်္လာ–သောကြာ ပို့ဆောင် · PO ၃ ရက်ကြိုတင်',
      dateBadge: '၁–၁၅ ဒီဇင်ဘာ ၂၀၂၆',
      searchPlaceholder: 'ကြက်သားရှာရန် ဥပမာ- ရင်ပုံ၊ အတောင်ပံ၊ ပေါင်...',
      dropsHeading: '၁–၁၅ ဒီဇင်ဘာ အထူးကုန်ပစ္စည်းများ',
      dropsSub: '၂၃ နိုဝင်ဘာ ၂၀၂၆ ထုတ်ပြန်ချက်',
      chips: {
        all: 'အားလုံး',
        featured: 'အထူးရွေးချယ်',
        'whole-breast': 'တစ်ကောင်လုံး & ရင်ပုံ',
        'wings-legs': 'တောင်ပံ & ပေါင်',
        'feet-offal': 'ခြေထောက် & ကလီစာ',
        khaosuangwang: 'ကြက်ကင်အတွက်',
      },
      categories: {
        'whole-breast': 'ကြက်တစ်ကောင်လုံးနှင့် ရင်ပုံသား',
        'wings-legs': 'တောင်ပံ၊ ပေါင်ရင်းနှင့် ပေါင်သား',
        'feet-offal': 'ခြေထောက်၊ အရိုးနှင့် ကလီစာ',
        khaosuangwang: 'Khao Suan Kwang ကြက်ကင်အတွက်',
      },
      itemsUnit: 'မျိုး',
      perKg: '฿/kg',
      perPackPrefix: 'ခန့်မှန်း',
      bahtPerKgUnit: 'ဘတ်/kg',
      featuredTag: 'အကြံပြု',
      estimatedNote: 'ပို့ဆောင်ချိန်အလေးချိန်တိုင်းမည်',
      termsToggleTitle: 'ဈေးနှုန်းစည်းကမ်းချက်များ (၁–၁၅ ဒီဇင်ဘာ ၂၀၂၆)',
      termsToggleSubtitle: 'ဈေးနှုန်း ၁၅ ရက် · သက်တမ်း ၇ ရက် · Credit ၂ ရက်',
      emptyText: 'ရှာဖွေသော ကုန်ပစ္စည်း မတွေ့ပါ',
      resetFilterBtn: 'ကုန်ပစ္စည်းအားလုံးပြရန်',
      selectedPrefix: 'ရွေးချယ်ပြီး',
      packsUnit: 'အိတ်/ထုပ်',
      kgUnit: 'kg',
      moqHint: (kg) =>
        kg >= 720
          ? 'အနည်းဆုံး 800 kg ပြည့်မီပါသည်'
          : `အနည်းဆုံး 800 kg (နောက်ထပ် ${(800 - kg).toLocaleString('en-US')} kg လိုသေးသည်)`,
      checkoutLabel: 'တင်ပြချက်ပြုလုပ်မည်',
      selectAtLeastOne: 'ဈေးနှုန်းတောင်းဆိုရန် ကုန်ပစ္စည်းရွေးပါ',
    },
    checkout: {
      pageTitle: 'ဈေးနှုန်းတောင်းဆိုလွှာ / တင်ပြချက်',
      pageSubtitle: '၁–၁၅ ဒီဇင်ဘာ ၂၀၂၆ · Siam Feed & Foods',
      itemsHeading: (count) => `တင်ပြမည့် ကုန်ပစ္စည်း (${count} မျိုး)`,
      editLink: 'ပြင်ဆင်ရန်',
      proposedPriceLabel: 'တင်ပြလိုသောဈေး (ဘတ်/kg)',
      proposedPricePlaceholder: 'ညှိနှိုင်းဈေး (ရှိလျှင်)',
      totalSummary: (packs, kg) =>
        `စုစုပေါင်း ${packs.toLocaleString('en-US')} ထုပ် (ခန့်မှန်း ${kg.toLocaleString('en-US')} kg)`,
      moqStatusMet: 'အနည်းဆုံး 800 kg (+/-10%) ပြည့်မီပါသည်',
      moqStatusUnder: (kg) =>
        `မှတ်ချက်- ပုံမှန်အနည်းဆုံး 800 kg +/-10% ဖြစ်သည် (လက်ရှိ ${kg.toLocaleString('en-US')} kg)`,
      pickupHeading: 'ဆက်သွယ်ရန်နှင့် တင်ပြချက်အချက်အလက်',
      customerNameLabel: 'ဆိုင်အမည် / ကုမ္ပဏီ / ဆက်သွယ်သူ',
      customerNamePlaceholder: 'ဆိုင်အမည် သို့မဟုတ် အမည်ထည့်ပါ',
      phoneLabel: 'ဖုန်းနံပါတ်',
      phonePlaceholder: '08X-XXX-XXXX',
      lineIdLabel: 'LINE ID (ရှိလျှင်)',
      lineIdPlaceholder: '@shop သို့မဟုတ် LINE ID',
      deliveryDateLabel: 'ပစ္စည်းလိုချင်သောရက်စွဲ',
      deliveryDateHint: 'တနင်္လာ–သောကြာ ပို့ဆောင် (PO ၃ ရက်ကြိုတင် မွန်းတည့် ၁၂ နာရီမတိုင်မီ)',
      customerNoteLabel: 'မှတ်ချက် / အထူးတောင်းဆိုချက်',
      customerNotePlaceholder: 'အရွယ်အစား၊ ဈေးနှုန်းညှိနှိုင်းချက်...',
      callbackLabel: 'ပြန်လည်ဆက်သွယ်စေလိုသော အချိန်',
      slots: {
        immediate: 'ချက်ချင်းဆက်သွယ်ရန်',
        morning: '10:00–12:00',
        afternoon: '13:00–16:00',
      },
      noticeText:
        'ယခုအဆင့်တွင် ငွေပေးချေရန် မလိုသေးပါ (ပစ္စည်းစစ်ဆေးပြီး ၂ ရက်အတွင်း ငွေပေးချေရန်)။ အရောင်းဌာနမှ ပြန်လည်ဆက်သွယ် အတည်ပြုပေးပါမည်။',
      ctaSubmit: (totalFormatted) => `အရောင်းဌာနသို့ တင်ပြမည် (฿${totalFormatted})`,
      validationError: 'ဆိုင်အမည်နှင့် ဖုန်းနံပါတ်ကို ဖြည့်စွက်ပါ',
      emptyCartTitle: 'ရွေးချယ်ထားသော ကုန်ပစ္စည်းမရှိသေးပါ',
      emptyCartDesc: 'ဈေးနှုန်းတောင်းဆိုရန် ကုန်ပစ္စည်းစာရင်းမှ အရင်ရွေးချယ်ပါ',
      backToCatalog: 'ကုန်ပစ္စည်းရွေးချယ်ရန်',
    },
    confirmation: {
      pageTitle: 'ဈေးနှုန်းတောင်းဆိုမှု အတည်ပြုပြီး',
      companyName: 'Siam Feed & Foods Co., Ltd.',
      refLabel: 'ဈေးနှုန်းတောင်းဆိုမှု အမှတ်စဉ်',
      statusBadge: 'ပေးပို့ပြီး',
      nextStepLabel: 'နောက်တစ်ဆင့်',
      nextStepValue: 'အရောင်းဌာနမှ PO နှင့် ပို့ဆောင်မည့်ရက်ကို ပြန်ဆက်သွယ်အတည်ပြုမည်',
      dateLabel: 'ဈေးနှုန်းကာလ',
      dateValue: '၁–၁၅ ဒီဇင်ဘာ ၂၀၂၆',
      contactLabel: 'ဆက်သွယ်ရန်',
      phoneLabel: 'ဖုန်းနံပါတ်',
      deliveryDateLabel: 'ပို့ဆောင်စေလိုသောရက်',
      noteLabel: 'ဖောက်သည်မှတ်ချက်',
      totalLabel: (packs, kg) =>
        `ခန့်မှန်း ${packs.toLocaleString('en-US')} ထုပ် (${kg.toLocaleString('en-US')} kg)`,
      proposedTag: 'တင်ပြဈေး',
      callBtn: 'အရောင်းဌာနသို့ ဖုန်းခေါ်ရန်',
      lineBtn: 'LINE ဖြင့်ဆက်သွယ်ရန်',
      lineModalTitle: 'LINE OA မှတစ်ဆင့် ဆက်သွယ်ရန်',
      lineModalDesc:
        'LINE တွင် @siamfeedfoods ကိုထည့်ပြီး ဈေးနှုန်းတောင်းဆိုမှု အမှတ်စဉ်ကို ပေးပို့ပါ။',
      lineModalIdLabel: 'LINE Official Account',
      copyRefBtn: 'အမှတ်စဉ် ကူးယူမည်',
      copiedText: 'ကူးယူပြီး',
      closeBtn: 'ပိတ်မည်',
      locTitle: 'Siam Feed & Foods စက်ရုံတည်နေရာ',
      locAddr: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
      locTel: 'ဖုန်း 02-0408244 • တနင်္လာ–သောကြာ ပို့ဆောင်',
      backBtn: 'ကုန်ပစ္စည်းထပ်မံကြည့်ရှုရန်',
      viewInDashboard: 'အရောင်းဌာန ဒက်ရှ်ဘုတ်တွင်ကြည့်ရန်',
    },
  },
};

export const LANG_LABEL_DISPLAY: Record<Language, string> = {
  th: 'ไทย',
  en: 'EN',
  mm: 'မြန်မာ',
};
