import { useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Filter,
  Globe,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface ShowcaseTemplateProps {
  projectId: string;
  viewport: 'desktop' | 'mobile';
  isArabic: boolean;
}

/* ------------------------------------------------------------------
   Template 01: Unified B2B Client Portal (Live Interactive Demo)
   ------------------------------------------------------------------ */
function ClientPortalTemplate({ viewport, isArabic }: { viewport: 'desktop' | 'mobile'; isArabic: boolean }) {
  const [tab, setTab] = useState<'milestones' | 'deliverables' | 'approvals'>('milestones');
  const [approvedIds, setApprovedIds] = useState<string[]>(['d1']);

  const toggleApprove = (id: string) => {
    setApprovedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const deliverables = [
    {
      id: 'd1',
      title: isArabic ? 'نظام الواجهة الرئيسي والخطوط' : 'Core Interface & Typography System',
      stage: isArabic ? 'التصميم' : 'Design',
      date: isArabic ? 'تم التسليم' : 'Delivered',
    },
    {
      id: 'd2',
      title: isArabic ? 'بوابة الطلبات وقاعدة البيانات السحابية' : 'Request Portal & Cloud Schema',
      stage: isArabic ? 'التطوير' : 'Engineering',
      date: isArabic ? 'جاهز للمراجعة' : 'Ready for Review',
    },
    {
      id: 'd3',
      title: isArabic ? 'مراجعة النسخة العربية (RTL) والجوال' : 'Arabic RTL & Mobile Verification',
      stage: isArabic ? 'الاختبار' : 'QA Check',
      date: isArabic ? 'جاهز للاعتماد' : 'Ready for Sign-off',
    },
  ];

  const completionPct = Math.round((approvedIds.length / deliverables.length) * 100);
  const isMobile = viewport === 'mobile';

  return (
    <div className="space-y-4">
      {/* Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/10 pb-3">
        <div>
          <p className="font-mono-tech text-[10px] text-[#3B82F6]">
            {isArabic ? 'نموذج استعراضي · بوابة عملاء B2B' : 'SHOWCASE TEMPLATE · B2B CLIENT PORTAL'}
          </p>
          <h4 className="mt-0.5 text-sm font-semibold text-[#FFFFFF]">
            {isArabic ? 'مساحة متابعة المنصة الرقمية' : 'Digital Platform Delivery Workspace'}
          </h4>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#FFFFFF]/12 bg-[#050810] p-1">
          {(
            [
              { id: 'milestones', label: isArabic ? 'المراحل' : 'Milestones' },
              { id: 'deliverables', label: isArabic ? 'المخرجات' : 'Deliverables' },
              { id: 'approvals', label: isArabic ? 'الاعتمادات' : 'Approvals' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-2.5 py-1 text-[11px] transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#3B82F6] font-semibold text-[#FFFFFF]'
                  : 'text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Completion Metrics */}
      <div className={`grid gap-2.5 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
        <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-3">
          <p className="font-mono-tech text-[10px] text-[#94A3B8]">
            {isArabic ? 'تقدم الاعتمادات (تفاعلي)' : 'Approval Progress (Interactive)'}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-lg font-semibold tabular-nums text-[#FFFFFF]">{completionPct}%</span>
            <span className="font-mono-tech text-[11px] text-[#10B981]">
              {approvedIds.length}/{deliverables.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#FFFFFF]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#10B981] transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-3">
          <p className="font-mono-tech text-[10px] text-[#94A3B8]">
            {isArabic ? 'المرحلة النشطة' : 'Active Phase'}
          </p>
          <p className="mt-1.5 text-sm font-semibold text-[#FFFFFF]">
            {isArabic ? 'التكامل والمراجعة النهائية' : 'Integration & Sign-off'}
          </p>
          <p className="mt-1 text-[11px] text-[#60A5FA]">
            {isArabic ? 'اضغط اعتماد لتجربة التحديث الحي' : 'Click approve below to test live state'}
          </p>
        </div>

        <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-3">
          <p className="font-mono-tech text-[10px] text-[#94A3B8]">
            {isArabic ? 'تجربة اللغات' : 'Locale Parity'}
          </p>
          <p className="mt-1.5 text-sm font-semibold text-[#10B981]">
            {isArabic ? 'RTL + LTR متزامن' : 'Synchronized RTL + LTR'}
          </p>
          <p className="mt-1 text-[11px] text-[#94A3B8]">
            {isArabic ? 'نموذج غير تابع لعميل محدد' : 'Illustrative showcase template'}
          </p>
        </div>
      </div>

      {/* Interactive Rows */}
      <div className="space-y-2">
        {deliverables
          .filter((item) => (tab === 'approvals' ? !approvedIds.includes(item.id) : true))
          .map((item) => {
            const isApproved = approvedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FFFFFF]/10 bg-[#050810]/90 px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${isApproved ? 'text-[#10B981]' : 'text-[#60A5FA]'}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#FFFFFF]">{item.title}</p>
                    <p className="text-[11px] text-[#94A3B8]">
                      {item.stage} · {item.date}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleApprove(item.id)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isApproved
                      ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]'
                      : 'border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#FFFFFF] hover:bg-[#3B82F6]'
                  }`}
                >
                  {isApproved
                    ? isArabic
                      ? 'معتمد ✓'
                      : 'Approved ✓'
                    : isArabic
                      ? 'اعتماد المخرج'
                      : 'Approve Now'}
                </button>
              </div>
            );
          })}
        {tab === 'approvals' && approvedIds.length === deliverables.length && (
          <div className="rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-4 py-3 text-center text-xs text-[#FFFFFF]">
            {isArabic
              ? 'تم اعتماد جميع المخرجات في هذا النموذج التفاعلي! اضغط على "المخرجات" لإعادة الاختبار.'
              : 'All showcase deliverables approved! Switch back to Milestones or toggle any item.'}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Template 02: Operations & Dispatch Queue Console (Live Interactive)
   ------------------------------------------------------------------ */
function OperationsConsoleTemplate({
  viewport,
  isArabic,
}: {
  viewport: 'desktop' | 'mobile';
  isArabic: boolean;
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'cleared' | 'review'>('all');
  const [records, setRecords] = useState([
    {
      code: 'OP-408',
      title: isArabic ? 'تجهيز دفعة المستودع الشمالي' : 'North Hub Inventory Allocation',
      unit: isArabic ? '42 وحدة' : '42 units',
      status: 'cleared' as const,
    },
    {
      code: 'OP-409',
      title: isArabic ? 'اعتماد طلب توريد مركزي' : 'Central Supply Purchase Sign-off',
      unit: isArabic ? '18 وحدة' : '18 units',
      status: 'review' as const,
    },
    {
      code: 'OP-410',
      title: isArabic ? 'مراجعة مسار الشحن المبرد' : 'Cold-Chain Dispatch Verification',
      unit: isArabic ? '12 شحنة' : '12 routes',
      status: 'review' as const,
    },
    {
      code: 'OP-411',
      title: isArabic ? 'تحديث سجل الفواتير الأسبوعي' : 'Weekly Settlement Log Sync',
      unit: isArabic ? '64 سجل' : '64 entries',
      status: 'cleared' as const,
    },
  ]);

  const toggleStatus = (code: string) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.code === code ? { ...r, status: r.status === 'cleared' ? 'review' : 'cleared' } : r
      )
    );
  };

  const filtered = records.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesQuery =
      query.trim() === '' ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.code.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const clearedCount = records.filter((r) => r.status === 'cleared').length;
  const reviewCount = records.length - clearedCount;
  const isMobile = viewport === 'mobile';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/10 pb-3">
        <div>
          <p className="font-mono-tech text-[10px] text-[#F97316]">
            {isArabic ? 'نموذج استعراضي · لوحة إدارة العمليات' : 'SHOWCASE TEMPLATE · OPERATIONS CONSOLE'}
          </p>
          <h4 className="mt-0.5 text-sm font-semibold text-[#FFFFFF]">
            {isArabic ? 'مراقبة الطلبات وسير العمل اليومي' : 'Live Dispatch & Queue Management'}
          </h4>
        </div>

        <div className="flex items-center gap-2 font-mono-tech text-[11px]">
          <span className="text-[#10B981] tabular-nums">
            {isArabic ? `معتمد: ${clearedCount}` : `Cleared: ${clearedCount}`}
          </span>
          <span className="text-[#94A3B8]">·</span>
          <span className="text-[#F97316] tabular-nums">
            {isArabic ? `للمراجعة: ${reviewCount}` : `Review: ${reviewCount}`}
          </span>
        </div>
      </div>

      {/* Interactive Search & Filter Controls */}
      <div className={`flex gap-2 ${isMobile ? 'flex-col' : 'items-center justify-between'}`}>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isArabic ? 'ابحث برقم الطلب أو الوصف...' : 'Search code or workflow...'}
            className="w-full rounded-lg border border-[#FFFFFF]/12 bg-[#050810] py-1.5 pe-3 ps-8 text-xs text-[#FFFFFF] placeholder:text-[#94A3B8] focus:border-[#F97316] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#FFFFFF]/12 bg-[#050810] p-1">
          {(
            [
              { id: 'all', label: isArabic ? 'الكل' : 'All' },
              { id: 'cleared', label: isArabic ? 'معتمد' : 'Cleared' },
              { id: 'review', label: isArabic ? 'للمراجعة' : 'Needs Review' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] transition-colors whitespace-nowrap ${
                statusFilter === f.id
                  ? 'bg-[#F97316] font-semibold text-[#FFFFFF]'
                  : 'text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              <Filter className="h-2.5 w-2.5" aria-hidden="true" />
              <span>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Queue List */}
      <div className="space-y-1.5">
        {filtered.map((row) => (
          <div
            key={row.code}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626]/90 px-3.5 py-2.5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-mono-tech text-[11px] font-semibold text-[#F97316] tabular-nums">
                {row.code}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#FFFFFF]">{row.title}</p>
                <p className="font-mono-tech text-[10px] text-[#94A3B8] tabular-nums">{row.unit}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleStatus(row.code)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                row.status === 'cleared'
                  ? 'border-[#10B981]/45 bg-[#10B981]/15 text-[#10B981]'
                  : 'border-[#F97316]/55 bg-[#F97316]/15 text-[#F97316] hover:bg-[#F97316] hover:text-[#FFFFFF]'
              }`}
            >
              {row.status === 'cleared'
                ? isArabic
                  ? 'معتمد · تغيير'
                  : 'Cleared · Toggle'
                : isArabic
                  ? 'اعتماد الآن'
                  : 'Mark Cleared'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Template 03: Bilingual Storefront & Digital Catalog (Live Interactive)
   ------------------------------------------------------------------ */
function BilingualCommerceTemplate({
  viewport,
  isArabic,
}: {
  viewport: 'desktop' | 'mobile';
  isArabic: boolean;
}) {
  const [previewLang, setPreviewLang] = useState<'ar' | 'en'>(isArabic ? 'ar' : 'en');
  const [cat, setCat] = useState<'all' | 'hardware' | 'workspace'>('all');
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1 });

  const localAr = previewLang === 'ar';

  const items = [
    {
      id: 'p1',
      category: 'hardware' as const,
      name: localAr ? 'محور تحكم مكتبي ذكي' : 'Modular Desk Hub Pro',
      price: 240,
      accent: '#10B981',
    },
    {
      id: 'p2',
      category: 'workspace' as const,
      name: localAr ? 'وحدة إضاءة معمارية' : 'Linear Studio Lamp',
      price: 165,
      accent: '#3B82F6',
    },
    {
      id: 'p3',
      category: 'hardware' as const,
      name: localAr ? 'شاشة معلومات تفاعلية' : 'Ambient Status Display',
      price: 310,
      accent: '#F97316',
    },
  ];

  const visible = cat === 'all' ? items : items.filter((i) => i.category === cat);
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = items.reduce((sum, i) => sum + (cart[i.id] || 0) * i.price, 0);
  const isMobile = viewport === 'mobile';

  const addItem = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <div dir={localAr ? 'rtl' : 'ltr'} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/10 pb-3">
        <div>
          <p className="font-mono-tech text-[10px] text-[#10B981]">
            {localAr
              ? 'نموذج استعراضي · متجر وكتالوج ثنائي اللغة'
              : 'SHOWCASE TEMPLATE · BILINGUAL STOREFRONT'}
          </p>
          <h4 className="mt-0.5 text-sm font-semibold text-[#FFFFFF]">
            {localAr ? 'متجر المنتجات الذكي' : 'Curated Studio Storefront'}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewLang((l) => (l === 'ar' ? 'en' : 'ar'))}
            className="inline-flex items-center gap-1 rounded-full border border-[#FFFFFF]/18 bg-[#050810] px-2.5 py-1 text-[11px] font-medium text-[#FFFFFF] transition-colors hover:border-[#10B981]"
          >
            <Globe className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
            <span>{localAr ? 'Switch to EN' : 'التبديل للعربية'}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/15 px-3 py-1 text-[11px] font-semibold text-[#FFFFFF]">
            <ShoppingBag className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            <span className="tabular-nums">{totalCount}</span>
            <span>·</span>
            <span className="font-mono-tech tabular-nums text-[#10B981]">${totalPrice}</span>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: 'all', label: localAr ? 'جميع المنتجات' : 'All Products' },
            { id: 'hardware', label: localAr ? 'الأجهزة' : 'Hardware' },
            { id: 'workspace', label: localAr ? 'بيئة العمل' : 'Workspace' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCat(tab.id)}
            className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
              cat === tab.id
                ? 'border-[#10B981] bg-[#10B981] font-semibold text-[#FFFFFF]'
                : 'border-[#FFFFFF]/15 text-[#CBD5E1] hover:text-[#FFFFFF]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Product Cards */}
      <div className={`grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
        {visible.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-3.5"
          >
            <div>
              <div
                className="mb-3 flex h-20 items-center justify-center rounded-lg border border-[#FFFFFF]/10"
                style={{
                  background: `radial-gradient(circle at 30% 25%, ${product.accent}35, #050810 85%)`,
                }}
              >
                <Package className="h-7 w-7" style={{ color: product.accent }} aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#FFFFFF]">{product.name}</p>
              <p className="mt-1 font-mono-tech text-sm font-semibold tabular-nums text-[#10B981]">
                ${product.price}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addItem(product.id)}
              className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-lg border border-[#FFFFFF]/15 bg-[#050810] py-1.5 text-[11px] font-medium text-[#FFFFFF] transition-colors hover:border-[#10B981] hover:bg-[#10B981]/20"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              <span>{localAr ? 'أضف للسلة' : 'Add to Bag'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Template 04: Booking, Analytics & SaaS Hub (Live Interactive Demo)
   ------------------------------------------------------------------ */
function BookingSaasTemplate({
  viewport,
  isArabic,
}: {
  viewport: 'desktop' | 'mobile';
  isArabic: boolean;
}) {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedSlot, setSelectedSlot] = useState<string>('11:00 AM');
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);

  const stats =
    range === '7d'
      ? { bookings: '48', growth: '+14%', pts: 'M0,44 L36,38 L72,30 L108,33 L144,22 L180,14 L216,10' }
      : range === '30d'
        ? { bookings: '194', growth: '+28%', pts: 'M0,46 L36,41 L72,36 L108,26 L144,28 L180,15 L216,7' }
        : { bookings: '582', growth: '+41%', pts: 'M0,48 L36,44 L72,34 L108,29 L144,19 L180,13 L216,4' };

  const slots = ['09:30 AM', '11:00 AM', '02:00 PM', '04:30 PM'];
  const isMobile = viewport === 'mobile';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/10 pb-3">
        <div>
          <p className="font-mono-tech text-[10px] text-[#8B5CF6]">
            {isArabic ? 'نموذج استعراضي · منصة حجوزات وتحليلات SaaS' : 'SHOWCASE TEMPLATE · BOOKING & SAAS HUB'}
          </p>
          <h4 className="mt-0.5 text-sm font-semibold text-[#FFFFFF]">
            {isArabic ? 'جدولة المواعيد ومؤشرات النمو' : 'Client Booking & Performance Hub'}
          </h4>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#FFFFFF]/12 bg-[#050810] p-1">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 font-mono-tech text-[11px] uppercase transition-colors ${
                range === r
                  ? 'bg-[#8B5CF6] font-semibold text-[#FFFFFF]'
                  : 'text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        {/* Live Chart Card */}
        <div className={`rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-3.5 ${isMobile ? '' : 'col-span-7'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono-tech text-[10px] text-[#94A3B8]">
                {isArabic ? 'إجمالي الحجوزات النشطة' : 'Confirmed Bookings'}
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-xl font-semibold tabular-nums text-[#FFFFFF]">
                  {stats.bookings}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#10B981]">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  {stats.growth}
                </span>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
          </div>

          <svg viewBox="0 0 216 54" className="mt-3 h-14 w-full overflow-visible" aria-hidden="true">
            <path d={stats.pts} fill="none" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Interactive Slot Booking */}
        <div className={`rounded-xl border border-[#FFFFFF]/10 bg-[#0F1626] p-3.5 ${isMobile ? '' : 'col-span-5'}`}>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FFFFFF]">
            <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>{isArabic ? 'جرّب حجز موعد' : 'Interactive Slot Picker'}</span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {slots.map((slot) => {
              const isBooked = bookedSlots.includes(slot);
              const isCurrent = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 font-mono-tech text-[10px] transition-colors ${
                    isBooked
                      ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]'
                      : isCurrent
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/25 text-[#FFFFFF]'
                        : 'border-[#FFFFFF]/12 bg-[#050810] text-[#CBD5E1]'
                  }`}
                >
                  <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>{slot}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setBookedSlots((prev) =>
                prev.includes(selectedSlot) ? prev : [...prev, selectedSlot]
              )
            }
            className="mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded-lg bg-[#8B5CF6] py-1.5 text-[11px] font-semibold text-[#FFFFFF] transition-opacity hover:opacity-90"
          >
            {bookedSlots.includes(selectedSlot) ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" />
                <span>{isArabic ? 'تم حجز الموعد تجريبياً' : 'Slot Reserved'}</span>
              </>
            ) : (
              <>
                <FileCheck2 className="h-3 w-3" aria-hidden="true" />
                <span>{isArabic ? `تأكيد ${selectedSlot}` : `Book ${selectedSlot}`}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseTemplatePreview({
  projectId,
  viewport,
  isArabic,
}: ShowcaseTemplateProps) {
  return (
    <div className="flex items-center justify-center bg-[#04060D] p-4 sm:p-6">
      <div
        className={`overflow-hidden rounded-[18px] border border-[#FFFFFF]/15 bg-[#090E1A] shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-all duration-200 ${
          viewport === 'mobile' ? 'w-full max-w-[390px]' : 'w-full'
        }`}
      >
        {/* Minimal Showcase Browser Frame Bar */}
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 bg-[#050810] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/20" />
            <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/20" />
            <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/20" />
          </div>
          <span className="font-mono-tech text-[10px] text-[#94A3B8]">
            {isArabic ? 'معاينة نموذج حي تفاعلي (ليس لمشروع عميل)' : 'Live Showcase Preview · Demonstration Template'}
          </span>
          <span className="font-mono-tech text-[10px] text-[#60A5FA]">
            {viewport === 'mobile' ? '390px' : '1440px'}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {projectId === 'client-portal' && (
            <ClientPortalTemplate viewport={viewport} isArabic={isArabic} />
          )}
          {projectId === 'operations-console' && (
            <OperationsConsoleTemplate viewport={viewport} isArabic={isArabic} />
          )}
          {projectId === 'bilingual-commerce' && (
            <BilingualCommerceTemplate viewport={viewport} isArabic={isArabic} />
          )}
          {projectId !== 'client-portal' &&
            projectId !== 'operations-console' &&
            projectId !== 'bilingual-commerce' && (
              <BookingSaasTemplate viewport={viewport} isArabic={isArabic} />
            )}
        </div>
      </div>
    </div>
  );
}
