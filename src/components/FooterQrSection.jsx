import { Plus, QrCode, ShieldCheck } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function FooterQrSection({ lang, copy, store }) {
  const brandName = lang === 'hi' ? store.business.hindiName : store.business.name;
  const address =
    lang === 'hi' ? store.business.hindiAddress : store.business.address;

  return (
    <footer className="relative overflow-hidden bg-[#0B3B24] py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(#FFFFFF 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <RevealOnScroll className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0B3B24]"
            >
              <Plus className="h-5 w-5 stroke-[2.75]" />
            </span>
            <p className="font-display text-xl font-semibold tracking-tight">
              {brandName}
            </p>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D7EAE0]">
            {address}
          </p>
          <p className="font-mono-tabular mt-2 text-sm font-semibold text-white">
            <a href={store.business.phoneHref} className="hover:underline">
              {store.business.phone}
            </a>
          </p>

          <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-xs">
            <h2 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#A7D7BE] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.footer.complianceHeading}</span>
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D7EAE0]">
              {copy.footer.complianceText}
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120} className="lg:col-span-5">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div
                aria-label="Pending counter QR code placeholder"
                className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-[#A7D7BE] bg-white/95 p-2 text-center text-[#0B3B24] shadow-xs"
              >
                <QrCode className="h-11 w-11 stroke-[1.6]" aria-hidden="true" />
                <span className="font-mono-tabular mt-1 text-[10px] font-bold tracking-wide uppercase">
                  QR Pending
                </span>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  {copy.footer.qrHeading}
                </h2>
                <Badge
                  variant="warning"
                  className="mt-1.5 border-[#FCD34D]/60 px-2.5 py-0.5 text-[11px]"
                >
                  {copy.footer.qrPendingBadge}
                </Badge>
                <p className="mt-2 text-xs leading-relaxed text-[#D7EAE0]">
                  {copy.footer.qrPendingText}
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Separator className="bg-white/15" />
        <p className="pt-6 text-xs text-[#B7D7C6]">
          © {new Date().getFullYear()} {copy.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
