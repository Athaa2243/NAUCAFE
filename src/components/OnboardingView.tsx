import { useState } from 'react';
import { ArrowRight, Coffee } from 'lucide-react';
import { ONBOARDING_SLIDES } from '../data/catalog';
import { CroissantMark } from './Icons';
import { ProductImage } from './ProductImage';

interface OnboardingViewProps {
  onComplete: () => void;
}

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [step, setStep] = useState(0);
  const current = ONBOARDING_SLIDES[step];
  const isLast = step === ONBOARDING_SLIDES.length - 1;

  const handlePrimary = () => {
    if (isLast) {
      onComplete();
    } else {
      setStep((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-surface flex flex-col justify-between px-5 lg:px-10 py-6 lg:py-8 max-w-md lg:max-w-6xl mx-auto animate-view-enter">
      {/* Top Brand Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm shrink-0">
            <CroissantMark className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold text-light-on-surface leading-tight">
              Costra
            </span>
            <span className="text-xs font-semibold text-light-secondary leading-tight">
              Bakery &amp; Cafe
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="min-h-[40px] rounded-full bg-light-surface-container-low hover:bg-light-surface-container px-4 py-2 text-xs font-bold text-light-secondary transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          Lewati
        </button>
      </header>

      {/* Main Content — Mobile single column, Desktop 2-column split */}
      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-6 lg:gap-14 py-6 lg:py-10">
        {/* Hero Visual Card */}
        <div className="lg:col-span-6 w-full max-w-md lg:max-w-lg mx-auto">
          <div className="relative rounded-3xl bg-light-surface-container-lowest p-2.5 shadow-[var(--shadow-costra)]">
            <div className="relative w-full aspect-[3/4] max-h-[540px] rounded-2xl overflow-hidden bg-light-surface-container-low">
              <ProductImage
                src={current.image}
                alt={current.alt}
                fallbackVariant={step === 2 ? 'pastry' : 'latte'}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-light-surface-container-lowest/95 backdrop-blur-sm p-3.5 shadow-[var(--shadow-costra-lg)] flex items-center justify-between gap-3 animate-float-soft">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                    <Coffee className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold text-light-on-surface truncate">
                      {current.badgeTitle}
                    </span>
                    <span className="text-xs font-medium text-light-on-surface-variant truncate">
                      {current.badgeSub}
                    </span>
                  </div>
                </div>
                <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-2.5 py-1 text-xs font-bold tabular-nums whitespace-nowrap shrink-0">
                  {current.badgeTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copy + Stepper + CTA */}
        <section className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-4 lg:gap-6 px-1">
          <p className="font-tagline text-3xl lg:text-4xl font-semibold text-light-secondary">
            {current.tagline}
          </p>

          <h1 className="font-display text-[30px] leading-[36px] lg:text-[42px] lg:leading-[48px] font-extrabold tracking-tight text-light-on-surface text-balance max-w-lg">
            {current.title}
          </h1>

          <p className="text-sm lg:text-base font-medium text-light-on-surface-variant leading-relaxed max-w-md text-pretty">
            {current.body}
          </p>

          {/* Controls */}
          <div className="w-full max-w-md flex flex-col gap-5 pt-2">
            {/* Interactive Step Dots */}
            <div
              className="flex items-center justify-center lg:justify-start gap-2"
              role="tablist"
              aria-label={`Langkah onboarding ${step + 1} dari ${ONBOARDING_SLIDES.length}`}
            >
              {ONBOARDING_SLIDES.map((slide, idx) => {
                const active = idx === step;
                return (
                  <button
                    key={slide.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Langkah ${idx + 1}: ${slide.badgeTitle}`}
                    onClick={() => setStep(idx)}
                    className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      active
                        ? 'w-7 bg-light-primary'
                        : 'w-2 bg-light-outline-variant hover:bg-light-outline'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handlePrimary}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 text-sm font-bold shadow-[var(--shadow-costra)] hover:opacity-95 active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>{isLast ? 'Mulai Pesan' : 'Lanjut'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              {!isLast && (
                <button
                  type="button"
                  onClick={onComplete}
                  className="hidden sm:inline-flex min-h-[48px] items-center justify-center rounded-full bg-light-surface-container-low text-light-secondary px-6 py-3.5 text-sm font-bold hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Langsung ke Menu
                </button>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
