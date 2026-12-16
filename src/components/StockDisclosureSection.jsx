'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import NumberTicker from '@/components/ui/NumberTicker';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DualToneCapsuleSvg,
  ScoredTabletSvg,
} from '@/components/MedicalMotionGraphics';

const PAGE_SIZE = 8;

function formatCurrency(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '—';
  }
  return `₹${value.toFixed(2)}`;
}

function formatIsoDate(isoDate, lang) {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function StockDisclosureSection({
  lang,
  copy,
  stockData,
  isHospitalPharmacy,
}) {
  const [query, setQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return stockData.items.filter((item) => {
      if (availabilityFilter === 'in_stock' && !item.inStock) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return (
        item.medicineName.toLowerCase().includes(normalized) ||
        item.genericName.toLowerCase().includes(normalized) ||
        item.manufacturer.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized)
      );
    });
  }, [stockData.items, query, availabilityFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageItems = filteredItems.slice(startIdx, startIdx + PAGE_SIZE);

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (nextFilter) => {
    setAvailabilityFilter(nextFilter);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setQuery('');
    setAvailabilityFilter('all');
    setCurrentPage(1);
  };

  const dummyNotice =
    lang === 'hi' ? stockData.dataNoticeHi : stockData.dataNoticeEn;
  const formattedUpdated = formatIsoDate(stockData.lastUpdated, lang);

  return (
    <section
      id="stock"
      aria-labelledby="stock-heading"
      className="scroll-mt-24 border-b border-border bg-card py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="animate-float-slow hidden items-center -space-x-2 rounded-xl border border-border bg-background px-2.5 py-2 sm:flex">
                <DualToneCapsuleSvg className="h-7 w-11" />
                <ScoredTabletSvg className="h-6 w-6" />
              </div>
              <div>
                <p className="eyebrow-label text-primary">
                  {copy.stock.eyebrow}
                </p>
                <h2
                  id="stock-heading"
                  className="font-display mt-1.5 text-3xl font-semibold text-foreground sm:text-[2.45rem] sm:leading-[1.14]"
                >
                  <AnimatedGradientText>{copy.stock.title}</AnimatedGradientText>
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="secondary" className="rounded-xl px-3.5 py-2">
                <span>
                  {lang === 'hi' ? 'कुल नमूना प्रविष्टियाँ:' : 'Catalog Entries:'}
                </span>
                <NumberTicker
                  value={stockData.items.length}
                  className="font-bold text-foreground"
                />
              </Badge>

              <Badge variant="secondary" className="rounded-xl px-3.5 py-2">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.stock.lastUpdatedLabel}:</span>
                <time
                  dateTime={stockData.lastUpdated || undefined}
                  className="font-mono-tabular"
                >
                  {formattedUpdated}
                </time>
              </Badge>

              {stockData.isDevelopmentDummy && (
                <Badge variant="warning" className="rounded-xl px-3 py-2">
                  {copy.stock.dummyBadge}
                </Badge>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {stockData.isDevelopmentDummy && dummyNotice && (
          <div
            role="note"
            className="mt-5 rounded-xl border border-[#FCD34D] bg-[#FFFBEB] px-4 py-3 text-sm font-medium text-[#92400E]"
          >
            {dummyNotice}
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label
              htmlFor="stock-search-input"
              className="block text-xs font-semibold tracking-wide text-[#2F3E35] uppercase"
            >
              {copy.stock.searchLabel}
            </label>
            <div className="relative mt-1.5 flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground"
              />
              <Input
                id="stock-search-input"
                type="search"
                value={query}
                onChange={handleSearchChange}
                placeholder={copy.stock.searchPlaceholder}
                className="pr-20 pl-10"
              />
              {query && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setCurrentPage(1);
                  }}
                  className="absolute right-1.5 min-h-[32px] px-2.5 text-primary"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.stock.clearSearch}</span>
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Availability filter"
              className="inline-flex rounded-xl border border-border bg-background p-1"
            >
              <Button
                type="button"
                size="sm"
                variant={availabilityFilter === 'all' ? 'default' : 'ghost'}
                onClick={() => handleFilterChange('all')}
                aria-pressed={availabilityFilter === 'all'}
                className="rounded-lg"
              >
                {copy.stock.filterAll}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={availabilityFilter === 'in_stock' ? 'default' : 'ghost'}
                onClick={() => handleFilterChange('in_stock')}
                aria-pressed={availabilityFilter === 'in_stock'}
                className="rounded-lg"
              >
                {copy.stock.filterInStock}
              </Button>
            </div>

            <p
              className="font-mono-tabular text-xs font-medium text-muted-foreground"
              aria-live="polite"
            >
              {copy.stock.showingPrefix}{' '}
              <span className="font-semibold text-foreground">
                {filteredItems.length === 0 ? 0 : startIdx + 1}–
                {Math.min(startIdx + PAGE_SIZE, filteredItems.length)}
              </span>{' '}
              {copy.stock.ofText}{' '}
              <span className="font-semibold text-foreground">
                {filteredItems.length}
              </span>{' '}
              {copy.stock.itemsText}
            </p>
          </div>
        </div>

        {/* Empty State */}
        {pageItems.length === 0 ? (
          <Card className="mt-6 border-dashed border-[#C6D8CE] bg-background px-6 py-10 text-center">
            <p className="font-display text-lg font-semibold text-foreground">
              {copy.stock.emptyTitle}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {copy.stock.emptyBody}
            </p>
            <Button
              type="button"
              size="sm"
              onClick={handleClearSearch}
              className="mt-4"
            >
              {copy.stock.clearSearch}
            </Button>
          </Card>
        ) : (
          <>
            {/* Desktop Shadcn Table */}
            <RevealOnScroll delay={70}>
              <Card className="mt-6 hidden overflow-hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>{copy.stock.columns.medicine}</TableHead>
                      <TableHead>{copy.stock.columns.generic}</TableHead>
                      <TableHead>{copy.stock.columns.manufacturer}</TableHead>
                      <TableHead>{copy.stock.columns.status}</TableHead>
                      <TableHead className="text-right">
                        {copy.stock.columns.qty}
                      </TableHead>
                      <TableHead className="text-right">
                        {copy.stock.columns.mrp}
                      </TableHead>
                      {isHospitalPharmacy && (
                        <>
                          <TableHead className="text-right">
                            {copy.stock.columns.ptr}
                          </TableHead>
                          <TableHead className="text-right">
                            {copy.stock.columns.ptc}
                          </TableHead>
                        </>
                      )}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pageItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="font-semibold text-foreground">
                            {item.medicineName}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {item.packSize} • {item.category}
                          </div>
                        </TableCell>
                        <TableCell className="text-[#2F3E35]">
                          {item.genericName}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {item.manufacturer}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={item.inStock ? 'secondary' : 'muted'}
                            className="border-transparent px-2.5 py-0.5"
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                item.inStock ? 'bg-[#157347]' : 'bg-[#6B7280]'
                              }`}
                            />
                            <span>
                              {item.inStock
                                ? copy.stock.inStockTag
                                : copy.stock.outOfStockTag}
                            </span>
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono-tabular text-right font-medium text-foreground">
                          {item.quantity}
                        </TableCell>
                        <TableCell className="font-mono-tabular text-right font-semibold text-foreground">
                          {formatCurrency(item.mrp)}
                        </TableCell>
                        {isHospitalPharmacy && (
                          <>
                            <TableCell className="font-mono-tabular text-right">
                              {formatCurrency(item.ptr)}
                            </TableCell>
                            <TableCell className="font-mono-tabular text-right">
                              {formatCurrency(item.ptc)}
                            </TableCell>
                          </>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </RevealOnScroll>

            {/* Mobile Cards */}
            <div className="mt-5 space-y-3 md:hidden">
              {pageItems.map((item) => (
                <Card key={item.id} className="bg-background p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {item.medicineName}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.packSize} • {item.manufacturer}
                      </p>
                    </div>
                    <Badge
                      variant={item.inStock ? 'secondary' : 'muted'}
                      className="shrink-0 border-transparent px-2.5 py-0.5"
                    >
                      {item.inStock
                        ? copy.stock.inStockTag
                        : copy.stock.outOfStockTag}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#2F3E35]">
                    {item.genericName}
                  </p>
                  <div className="font-mono-tabular mt-3 flex items-center justify-between border-t border-border pt-2.5 text-xs">
                    <span className="text-muted-foreground">
                      {copy.stock.columns.qty}:{' '}
                      <strong className="text-foreground">{item.quantity}</strong>
                    </span>
                    <span className="font-semibold text-primary">
                      {copy.stock.columns.mrp}: {formatCurrency(item.mrp)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Stock table pagination"
                className="mt-6 flex flex-wrap items-center justify-between gap-3"
              >
                <p className="font-mono-tabular text-xs font-medium text-muted-foreground">
                  {copy.stock.pageLabel} {safePage} {copy.stock.ofText}{' '}
                  {totalPages}
                </p>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="subtle"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="min-h-[40px]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.stock.prevPage}</span>
                  </Button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <Button
                        key={pageNum}
                        type="button"
                        size="sm"
                        variant={safePage === pageNum ? 'default' : 'subtle'}
                        onClick={() => setCurrentPage(pageNum)}
                        aria-current={safePage === pageNum ? 'page' : undefined}
                        className="font-mono-tabular min-h-[40px] min-w-[40px]"
                      >
                        {pageNum}
                      </Button>
                    )
                  )}

                  <Button
                    type="button"
                    variant="subtle"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={safePage === totalPages}
                    className="min-h-[40px]"
                  >
                    <span>{copy.stock.nextPage}</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </nav>
            )}
          </>
        )}

        <p className="mt-6 rounded-xl border border-border bg-background px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {copy.stock.disclaimer}
        </p>
      </div>
    </section>
  );
}
