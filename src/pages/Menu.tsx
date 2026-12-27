import { TreeOfFlavours } from '../components/TreeOfFlavours';

export function MenuPage() {
  return (
    <div className="max-w-7xl w-full mx-auto px-page-margin py-gutter-lg pb-section-sm flex flex-col gap-gutter-lg">
      {/* Compact Botanical Header Band */}
      <section className="rounded-xl bg-sage text-white p-gutter-lg sm:p-gutter-xl shadow-botanical-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-white/85 uppercase tracking-wider">
            Rajarampuri Café &amp; Bakery
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-white">
            Tree of Flavours
          </h1>
          <p className="font-body text-body-md text-white/90 max-w-prose">
            Explore our menu as a living tree—select any branch to watch its curved shoots draw
            and blossom into dishes.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-gutter-md py-1.5 font-label text-label-md text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-veg border border-white" aria-hidden="true" />
            Veg
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-gutter-md py-1.5 font-label text-label-md text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-non-veg border border-white" aria-hidden="true" />
            Non-Veg
          </span>
        </div>
      </section>

      {/* Interactive Calligraphic SVG + GSAP Menu Tree */}
      <TreeOfFlavours />

      <p className="text-body-sm text-on-surface-variant text-center">
        Reference pricing shown for Soups, Salads &amp; Pastas — please confirm current menu
        prices and daily availability at the Rajarampuri counter.
      </p>
    </div>
  );
}
