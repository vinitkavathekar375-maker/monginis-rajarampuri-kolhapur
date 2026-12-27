import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Leaf, RotateCcw } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId, type MenuItem } from '../data/menu';
import { prefersReducedMotion } from '../animations/gsapAnimations';

type ActiveCatId = Exclude<MenuCategoryId, 'all'>;

const TREE_CATEGORIES = MENU_CATEGORIES.filter(
  (c): c is { id: ActiveCatId; label: string } => c.id !== 'all'
);

const CATEGORY_ACCENTS: Record<ActiveCatId, string> = {
  soups: 'Warm bowls · Veg & Chicken',
  salads: 'Crisp & garden fresh',
  pastas: 'Creamy & herbed plates',
  pizzas: 'Baked golden to order',
  sandwiches: 'Toasted bites & puffs',
  cakes: 'Celebration favourites',
};

function DietLine({ item }: { item: MenuItem }) {
  if (!item.diet) return null;
  if (item.diet === 'both') {
    return (
      <span className="inline-flex items-center gap-2 text-body-md font-label text-[#5D3F30]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-veg" aria-hidden="true" />
          Veg
        </span>
        <span className="text-outline">/</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-non-veg" aria-hidden="true" />
          Chicken
        </span>
      </span>
    );
  }
  const isVeg = item.diet === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5 text-body-md font-label text-[#5D3F30]">
      <span
        className={`w-2.5 h-2.5 rounded-full ${isVeg ? 'bg-veg' : 'bg-non-veg'}`}
        aria-hidden="true"
      />
      {isVeg ? 'Veg' : 'Non-Veg'}
    </span>
  );
}

/**
 * Generates an organic calligraphic Bézier path for a branch ending at (endX, endY).
 * Adds graceful S-curve inflection so branches look hand-drawn, never mechanical.
 */
function buildBranchPath(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  sway = 22
) {
  const dx = endX - startX;
  const c1x = startX + dx * 0.32;
  const c1y = startY + (endY - startY) * 0.12 - sway;
  const c2x = startX + dx * 0.68;
  const c2y = endY + (startY - endY) * 0.08 + sway * 0.7;
  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
}

/** Small delicate calligraphic spiral flourish near a branch tip */
function buildSwirlPath(tipX: number, tipY: number, dir = 1) {
  return `M ${tipX - 24} ${tipY + dir * 2} C ${tipX - 18} ${tipY - dir * 16}, ${
    tipX - 4
  } ${tipY - dir * 18}, ${tipX - 6} ${tipY - dir * 8} C ${tipX - 8} ${tipY - dir * 2}, ${
    tipX - 14
  } ${tipY - dir * 4}, ${tipX - 12} ${tipY - dir * 9}`;
}

/** Small almond leaf shape anchored at (x, y) */
function LeafBud({
  x,
  y,
  rotate,
  scale = 1,
  className = '',
  fill = '#4E6456',
}: {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
  className?: string;
  fill?: string;
}) {
  return (
    <g
      className={className}
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      style={{ transformBox: 'fill-box', transformOrigin: '0% 50%' }}
    >
      <path
        d="M 0 0 C 8 -8, 18 -6, 24 0 C 18 6, 8 8, 0 0 Z"
        fill={fill}
        opacity="0.92"
      />
      <path d="M 1 0 L 20 0" stroke="#DCE5DD" strokeWidth="0.8" opacity="0.65" />
    </g>
  );
}

/** Helper to prepare an SVG path for stroke-drawing animation */
function prepStroke(el: SVGGeometryElement | null) {
  if (!el) return 0;
  const len = el.getTotalLength();
  gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
  return len;
}

/**
 * Mobile Vertical Growing Branch View (< lg)
 */
function MobileCategoryBranch({
  items,
  categoryId,
  replayKey,
}: {
  items: MenuItem[];
  categoryId: ActiveCatId;
  replayKey: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rowHeight = 132;
  const totalHeight = Math.max(items.length * rowHeight + 28, 180);

  useEffect(() => {
    const scope = containerRef.current;
    if (!scope) return;

    if (prefersReducedMotion()) {
      gsap.set(scope.querySelectorAll('[data-m-path]'), { strokeDashoffset: 0, opacity: 1 });
      gsap.set(scope.querySelectorAll('[data-m-leaf], [data-m-bud]'), { scale: 1, opacity: 1 });
      gsap.set(scope.querySelectorAll('[data-m-name], [data-m-meta]'), { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const stem = scope.querySelector<SVGGeometryElement>('[data-m-stem]');
      const branches = Array.from(scope.querySelectorAll<SVGGeometryElement>('[data-m-branch]'));
      const swirls = Array.from(scope.querySelectorAll<SVGGeometryElement>('[data-m-swirl]'));
      const leaves = Array.from(scope.querySelectorAll('[data-m-leaf]'));
      const buds = Array.from(scope.querySelectorAll('[data-m-bud]'));
      const names = Array.from(scope.querySelectorAll('[data-m-name]'));
      const metas = Array.from(scope.querySelectorAll('[data-m-meta]'));

      prepStroke(stem);
      branches.forEach(prepStroke);
      swirls.forEach(prepStroke);
      gsap.set(leaves, { scale: 0, opacity: 0 });
      gsap.set(buds, { scale: 0, opacity: 0 });
      gsap.set(names, { x: -10, opacity: 0 });
      gsap.set(metas, { y: 6, opacity: 0 });

      const tl = gsap.timeline();
      if (stem) {
        tl.to(stem, { strokeDashoffset: 0, duration: 0.72, ease: 'power2.inOut' }, 0);
      }

      branches.forEach((br, idx) => {
        const startAt = 0.22 + idx * 0.22;
        tl.to(br, { strokeDashoffset: 0, duration: 0.5, ease: 'sine.out' }, startAt);
        if (swirls[idx]) {
          tl.to(swirls[idx], { strokeDashoffset: 0, duration: 0.32, ease: 'power2.out' }, startAt + 0.24);
        }
        if (leaves[idx]) {
          tl.to(
            leaves[idx],
            { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' },
            startAt + 0.18
          );
        }
        if (buds[idx]) {
          tl.to(
            buds[idx],
            { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(2.2)' },
            startAt + 0.4
          );
        }
        if (names[idx]) {
          tl.to(
            names[idx],
            { x: 0, opacity: 1, duration: 0.36, ease: 'power2.out' },
            startAt + 0.32
          );
        }
        if (metas[idx]) {
          tl.to(
            metas[idx],
            { y: 0, opacity: 1, duration: 0.34, ease: 'power2.out' },
            startAt + 0.46
          );
        }
      });
    }, scope);

    return () => ctx.revert();
  }, [categoryId, replayKey, items.length]);

  return (
    <div ref={containerRef} className="relative pl-12 pt-3 pb-4 overflow-hidden">
      {/* Vertical calligraphic SVG trunk + curved horizontal shoots */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-2 h-full w-16"
        viewBox={`0 0 64 ${totalHeight}`}
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          data-m-stem
          data-m-path
          d={`M 16 0 C 8 ${totalHeight * 0.25}, 24 ${totalHeight * 0.55}, 14 ${totalHeight - 16}`}
          stroke="#2F4437"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {items.map((item, idx) => {
          const y = 44 + idx * rowHeight;
          const anchorX = idx % 2 === 0 ? 15 : 18;
          return (
            <g key={item.id}>
              <path
                data-m-branch
                data-m-path
                d={`M ${anchorX} ${y - 18} C ${anchorX + 12} ${y - 14}, ${anchorX + 18} ${y + 6}, 50 ${y}`}
                stroke="#34463B"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                data-m-swirl
                data-m-path
                d={`M 32 ${y - 4} C 34 ${y - 18}, 46 ${y - 18}, 44 ${y - 9}`}
                stroke="#869A8C"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <LeafBud x={30} y={y - 6} rotate={-32} scale={0.7} className="origin-left" fill="#4E6456" />
              <circle
                data-m-bud
                cx="50"
                cy={y}
                r="4.5"
                fill="#C68A52"
                className="blossom-glow"
              />
            </g>
          );
        })}
      </svg>

      {/* Item labels sitting cleanly on cream background (NO rectangular cards) */}
      <ul className="flex flex-col">
        {items.map((item) => (
          <li
            key={item.id}
            style={{ minHeight: `${rowHeight}px` }}
            className="flex flex-col justify-center pl-4 pr-2 border-b border-outline-variant/35 last:border-b-0 py-3"
          >
            <div data-m-name className="flex items-center gap-3.5">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-botanical-sm shrink-0"
                />
              )}
              <div className="min-w-0">
                <span className="block font-display text-[20px] text-[#452719] leading-snug">
                  {item.name}
                </span>

                <div data-m-meta className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                  <DietLine item={item} />
                  <span className="font-label text-label-lg text-terracotta font-semibold tabular-nums">
                    {item.priceLabel ?? 'Price on enquiry'}
                  </span>
                  <Link
                    to={`/contact?item=${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center gap-1 font-label text-label-md text-sage-dark underline hover:text-terracotta"
                  >
                    Enquire
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TreeOfFlavours() {
  // Default to Soups so the complete signature SOUPS growth plays immediately,
  // while clicking any category smoothly collapses the current branch and grows the new one.
  const [displayedCategory, setDisplayedCategory] = useState<ActiveCatId | null>('soups');
  const [selectedCategory, setSelectedCategory] = useState<ActiveCatId | null>('soups');
  const [replayKey, setReplayKey] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const isTransitioningRef = useRef(false);

  const itemsForDisplayed = useMemo(() => {
    if (!displayedCategory) return [];
    return MENU_ITEMS.filter((item) => item.category === displayedCategory);
  }, [displayedCategory]);

  // Compute organic Y anchor positions along the desktop tree canvas
  // Every sub-branch sprouts seamlessly from the main calligraphic bough (zero floating gaps!)
  const desktopGeometry = useMemo(() => {
    const svgW = 900;
    const count = itemsForDisplayed.length;
    const svgH = Math.max(580, count * 124 + 90);
    const trunkStartX = 0;
    const trunkStartY = svgH * 0.54;
    const splitX = 235;
    const splitY = svgH * 0.5;

    // Exact cubic Bezier evaluation helper on the main branch so every sub-branch anchors ON the curve
    const cp1x = 80;
    const cp1y = trunkStartY + 32;
    const cp2x = 158;
    const cp2y = splitY - 34;
    const evalMain = (t: number) => {
      const mt = 1 - t;
      const x =
        mt * mt * mt * trunkStartX +
        3 * mt * mt * t * cp1x +
        3 * mt * t * t * cp2x +
        t * t * t * splitX;
      const y =
        mt * mt * mt * trunkStartY +
        3 * mt * mt * t * cp1y +
        3 * mt * t * t * cp2y +
        t * t * t * splitY;
      return { x, y };
    };

    const tipPositions = itemsForDisplayed.map((_, idx) => {
      const topPad = count === 3 ? 112 : count === 4 ? 86 : count === 5 ? 78 : 74;
      const bottomPad = count === 3 ? 112 : count === 4 ? 86 : count === 5 ? 78 : 74;
      const span = svgH - topPad - bottomPad;
      const y = count === 1 ? svgH / 2 : topPad + (span * idx) / (count - 1);
      const midFactor = count > 1 ? 1 - Math.abs(idx / (count - 1) - 0.5) * 1.25 : 1;
      const endX = 420 + Math.round(midFactor * 42);
      // Anchor right onto the main bough between t = 0.80 and t = 1.0 so shoots visually fork naturally
      const tAnchor = count === 1 ? 1 : 0.82 + (0.18 * idx) / (count - 1);
      const anchor = evalMain(tAnchor);
      const sway = (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 3) * 5);
      return { y, endX, anchorX: anchor.x, anchorY: anchor.y, sway };
    });

    const mainBranchPath = `M ${trunkStartX} ${trunkStartY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${splitX} ${splitY}`;
    const mainVeinPath = `M ${trunkStartX + 10} ${trunkStartY - 3} C ${cp1x + 3} ${cp1y - 6}, ${
      cp2x + 2
    } ${cp2y - 3}, ${splitX - 6} ${splitY - 2}`;

    return {
      svgW,
      svgH,
      trunkStartX,
      trunkStartY,
      splitX,
      splitY,
      mainBranchPath,
      mainVeinPath,
      tipPositions,
    };
  }, [itemsForDisplayed]);

  // Run organic growth timeline whenever displayedCategory or replayKey changes
  useEffect(() => {
    const scope = stageRef.current;
    if (!scope || !displayedCategory) return;

    activeTlRef.current?.kill();

    const mainBranch = scope.querySelector<SVGGeometryElement>('[data-main-branch]');
    const mainVein = scope.querySelector<SVGGeometryElement>('[data-main-vein]');
    const mainSwirl = scope.querySelector<SVGGeometryElement>('[data-main-swirl]');
    const subBranches = Array.from(scope.querySelectorAll<SVGGeometryElement>('[data-sub-branch]'));
    const subSwirls = Array.from(scope.querySelectorAll<SVGGeometryElement>('[data-sub-swirl]'));
    const leaves = Array.from(scope.querySelectorAll('[data-leaf]'));
    const blossoms = Array.from(scope.querySelectorAll('[data-blossom]'));
    const particles = Array.from(scope.querySelectorAll('[data-burst]'));
    const photos = Array.from(scope.querySelectorAll('[data-item-photo]'));
    const names = Array.from(scope.querySelectorAll('[data-item-name]'));
    const metas = Array.from(scope.querySelectorAll('[data-item-meta]'));

    if (prefersReducedMotion()) {
      gsap.set(
        [mainBranch, mainVein, mainSwirl, ...subBranches, ...subSwirls].filter(Boolean),
        { strokeDashoffset: 0, opacity: 1 }
      );
      gsap.set([...leaves, ...blossoms, ...photos], { scale: 1, opacity: 1 });
      gsap.set([...names, ...metas], { x: 0, y: 0, opacity: 1 });
      gsap.set(particles, { opacity: 0 });
      isTransitioningRef.current = false;
      return;
    }

    const ctx = gsap.context(() => {
      prepStroke(mainBranch);
      prepStroke(mainVein);
      prepStroke(mainSwirl);
      subBranches.forEach(prepStroke);
      subSwirls.forEach(prepStroke);

      gsap.set(leaves, { scale: 0, opacity: 0 });
      gsap.set(blossoms, { scale: 0, opacity: 0 });
      gsap.set(photos, { scale: 0.8, opacity: 0 });
      gsap.set(particles, { scale: 0, opacity: 0, x: 0, y: 0 });
      gsap.set(names, { x: -16, opacity: 0 });
      gsap.set(metas, { y: 8, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          isTransitioningRef.current = false;
        },
        onReverseComplete: () => {
          isTransitioningRef.current = false;
        },
      });

      // 1. Main calligraphic category branch grows out
      if (mainBranch) {
        tl.to(mainBranch, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0);
      }
      if (mainVein) {
        tl.to(mainVein, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' }, 0.08);
      }
      if (mainSwirl) {
        tl.to(mainSwirl, { strokeDashoffset: 0, duration: 0.55, ease: 'sine.out' }, 0.55);
      }

      // 2. Smaller curved branches extend one by one
      subBranches.forEach((branch, idx) => {
        const startAt = 0.45 + idx * 0.24;

        tl.to(
          branch,
          { strokeDashoffset: 0, duration: 0.68, ease: 'power2.out' },
          startAt
        );

        // Delicate spiral tendril offshoot
        if (subSwirls[idx]) {
          tl.to(
            subSwirls[idx],
            { strokeDashoffset: 0, duration: 0.42, ease: 'sine.out' },
            startAt + 0.34
          );
        }

        // Leaf buds unfurl along this branch
        const branchLeaves = scope.querySelectorAll(`[data-leaf-group="${idx}"]`);
        if (branchLeaves.length) {
          tl.to(
            branchLeaves,
            { scale: 1, opacity: 1, stagger: 0.07, duration: 0.36, ease: 'back.out(2)' },
            startAt + 0.22
          );
        }

        // 6. Blossom bud glows + subtle pollen burst when branch finishes growing
        if (blossoms[idx]) {
          tl.to(
            blossoms[idx],
            { scale: 1, opacity: 1, duration: 0.32, ease: 'back.out(2.5)' },
            startAt + 0.52
          );
        }

        const burstDots = scope.querySelectorAll(`[data-burst-group="${idx}"]`);
        if (burstDots.length) {
          burstDots.forEach((dot, bIdx) => {
            const angle = (bIdx * Math.PI) / 2 + 0.4;
            tl.fromTo(
              dot,
              { scale: 0.4, opacity: 0.95, x: 0, y: 0 },
              {
                scale: 1.15,
                opacity: 0,
                x: Math.cos(angle) * 20,
                y: Math.sin(angle) * 18,
                duration: 0.72,
                ease: 'power2.out',
              },
              startAt + 0.54
            );
          });
        }

        // 4. Optional medium circular photo blooms alongside the item name
        if (photos[idx]) {
          tl.to(
            photos[idx],
            { scale: 1, opacity: 1, duration: 0.44, ease: 'back.out(1.6)' },
            startAt + 0.36
          );
        }
        if (names[idx]) {
          tl.to(
            names[idx],
            { x: 0, opacity: 1, duration: 0.42, ease: 'power2.out' },
            startAt + 0.42
          );
        }

        // 5. Veg/Non-Veg indicator, price & Enquire fade in after the name
        if (metas[idx]) {
          tl.to(
            metas[idx],
            { y: 0, opacity: 1, duration: 0.38, ease: 'power2.out' },
            startAt + 0.62
          );
        }
      });

      activeTlRef.current = tl;
    }, scope);

    return () => {
      activeTlRef.current = null;
      ctx.revert();
    };
  }, [displayedCategory, replayKey]);

  const handleSelectCategory = useCallback(
    (nextId: ActiveCatId) => {
      if (isTransitioningRef.current) return;

      const isCollapsingSame = selectedCategory === nextId;
      const targetId = isCollapsingSame ? null : nextId;

      if (prefersReducedMotion() || !activeTlRef.current || !displayedCategory) {
        setSelectedCategory(targetId);
        setDisplayedCategory(targetId);
        if (targetId) setReplayKey((k) => k + 1);
        return;
      }

      isTransitioningRef.current = true;
      setSelectedCategory(targetId);

      // Reverse currently grown branch smoothly before switching or closing
      const currentTl = activeTlRef.current;
      currentTl.timeScale(2.1);
      currentTl.eventCallback('onReverseComplete', () => {
        isTransitioningRef.current = false;
        setDisplayedCategory(targetId);
        if (targetId) setReplayKey((k) => k + 1);
      });
      currentTl.reverse();
    },
    [selectedCategory, displayedCategory]
  );

  const handleReplay = useCallback(() => {
    if (!displayedCategory) {
      setSelectedCategory('soups');
      setDisplayedCategory('soups');
      setReplayKey((k) => k + 1);
      return;
    }
    setReplayKey((k) => k + 1);
  }, [displayedCategory]);

  const activeCategoryMeta = displayedCategory
    ? TREE_CATEGORIES.find((c) => c.id === displayedCategory)
    : null;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#FAF6EE] border border-outline-variant/80 shadow-botanical-sm">
      {/* Subtle floating decorative pollen particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="pollen-float absolute top-12 left-[22%] w-2 h-2 rounded-full bg-[#C68A52]/40" />
        <span className="pollen-float-alt absolute top-28 right-[18%] w-2.5 h-2.5 rounded-full bg-sage-soft/45" />
        <span className="pollen-float absolute bottom-20 left-[38%] w-1.5 h-1.5 rounded-full bg-[#C68A52]/50" />
        <span className="pollen-float-alt absolute bottom-14 right-[26%] w-2 h-2 rounded-full bg-sage-light/70" />
        <span className="pollen-float absolute top-1/2 right-[8%] w-1.5 h-1.5 rounded-full bg-terracotta/30" />
      </div>

      {/* Subtle header bar inside tree canvas */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-lg pt-gutter-lg pb-gutter-sm border-b border-outline-variant/50">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-sage-light/60 border border-sage-dark/20 flex items-center justify-center text-sage-dark">
            <Leaf className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-title-lg text-[#452719] leading-tight">
              Tree of Flavours
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Select a branch to watch it grow · click again to fold it back
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 rounded-full border border-sage-dark/30 bg-surface-container-lowest px-gutter-md py-1.5 font-label text-label-sm text-sage-dark hover:border-terracotta hover:text-terracotta transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Replay {activeCategoryMeta ? activeCategoryMeta.label : 'Soups'} Growth
        </button>
      </div>

      {/* DESKTOP: Horizontal Organic Calligraphic Tree */}
      <div className="hidden lg:grid grid-cols-12 relative z-10 min-h-[560px]">
        {/* Left: Category Root Branches */}
        <div
          className="col-span-3 relative py-gutter-lg pl-gutter-lg pr-6 flex flex-col justify-center gap-3.5 border-r border-outline-variant/40"
          role="tablist"
          aria-label="Tree of Flavours categories"
        >
          {/* Vertical organic spine connecting all category buds */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 right-0 w-8 h-[calc(100%-3rem)]"
            viewBox="0 0 32 420"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 28 0 C 12 100, 32 210, 14 310 C 4 360, 24 395, 22 420"
              stroke="#34463B"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>

          {TREE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`tree-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="tree-tabpanel"
                onClick={() => handleSelectCategory(cat.id)}
                className={`group relative text-left rounded-full py-2.5 pl-4 pr-8 transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-sage-dark ${
                  isActive
                    ? 'bg-sage-dark text-white shadow-botanical-sm translate-x-1'
                    : 'bg-surface-container-lowest/70 hover:bg-primary-container/60 text-[#452719] border border-outline-variant/70'
                }`}
              >
                <span className="block font-display text-[18px] leading-tight">
                  {cat.label}
                </span>
                <span
                  className={`block font-body text-[12px] leading-tight mt-0.5 ${
                    isActive ? 'text-sage-light' : 'text-on-surface-variant'
                  }`}
                >
                  {CATEGORY_ACCENTS[cat.id]}
                </span>

                {/* Branch bud connector on the right edge */}
                <span
                  aria-hidden="true"
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#C68A52] blossom-glow'
                      : 'bg-sage-soft/70 group-hover:bg-terracotta'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Growing Calligraphic SVG Branch & Floating Item Labels */}
        <div
          id="tree-tabpanel"
          role="tabpanel"
          aria-labelledby={selectedCategory ? `tree-tab-${selectedCategory}` : undefined}
          ref={stageRef}
          className="col-span-9 relative overflow-hidden"
          style={{ minHeight: `${desktopGeometry.svgH}px` }}
        >
          {!displayedCategory ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-gutter-xl gap-gutter-sm">
              <Leaf className="w-10 h-10 text-sage-soft/70 float-leaf" aria-hidden="true" />
              <p className="font-display text-headline-md text-[#452719]">
                Choose a Branch to Begin
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-sm">
                Click any category on the left—such as <strong>Soups</strong>—to watch its main
                branch and curved flourishes grow into dishes.
              </p>
            </div>
          ) : (
            <div
              className="relative w-full"
              style={{ height: `${desktopGeometry.svgH}px` }}
            >
              {/* Calligraphic SVG Tree Drawing */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
                viewBox={`0 0 ${desktopGeometry.svgW} ${desktopGeometry.svgH}`}
                preserveAspectRatio="xMinYMid meet"
                fill="none"
              >
                {/* Main category bough */}
                <path
                  data-main-branch
                  d={desktopGeometry.mainBranchPath}
                  stroke="#2F4437"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                {/* Delicate inner highlight vein */}
                <path
                  data-main-vein
                  d={desktopGeometry.mainVeinPath}
                  stroke="#869A8C"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Calligraphic main branch curl */}
                <path
                  data-main-swirl
                  d={`M 168 ${desktopGeometry.splitY - 12} C 185 ${
                    desktopGeometry.splitY - 58
                  }, 228 ${desktopGeometry.splitY - 56}, 222 ${desktopGeometry.splitY - 34} C 218 ${
                    desktopGeometry.splitY - 22
                  }, 202 ${desktopGeometry.splitY - 26}, 206 ${desktopGeometry.splitY - 36}`}
                  stroke="#4E6456"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                {/* Sub-branches for each dish */}
                {itemsForDisplayed.map((item, idx) => {
                  const pos = desktopGeometry.tipPositions[idx];
                  const d = buildBranchPath(
                    pos.anchorX,
                    pos.anchorY,
                    pos.endX,
                    pos.y,
                    pos.sway
                  );
                  const dir = idx % 2 === 0 ? -1 : 1;
                  const leafMidX = (pos.anchorX + pos.endX) * 0.5;
                  const leafMidY = (pos.anchorY + pos.y) * 0.5 - pos.sway * 0.12;

                  return (
                    <g key={item.id}>
                      <path
                        data-sub-branch
                        d={d}
                        stroke="#34463B"
                        strokeWidth={2.8}
                        strokeLinecap="round"
                      />
                      <path
                        data-sub-swirl
                        d={buildSwirlPath(pos.endX, pos.y, dir)}
                        stroke="#869A8C"
                        strokeWidth={1.35}
                        strokeLinecap="round"
                      />

                      {/* Organic leaf buds along branch */}
                      <g data-leaf data-leaf-group={idx}>
                        <LeafBud
                          x={leafMidX}
                          y={leafMidY}
                          rotate={dir * 38}
                          scale={0.85}
                          fill="#4E6456"
                        />
                      </g>
                      <g data-leaf data-leaf-group={idx}>
                        <LeafBud
                          x={pos.endX - 46}
                          y={pos.y + dir * 4}
                          rotate={-dir * 26}
                          scale={0.68}
                          fill="#869A8C"
                        />
                      </g>

                      {/* Glowing blossom dot at branch tip */}
                      <g data-blossom className="blossom-glow">
                        <circle cx={pos.endX} cy={pos.y} r="7.5" fill="#C68A52" opacity="0.26" />
                        <circle cx={pos.endX} cy={pos.y} r="4.8" fill="#C68A52" />
                        <circle cx={pos.endX - 1.2} cy={pos.y - 1.2} r="1.4" fill="#FFF8EF" />
                      </g>

                      {/* Tiny pollen burst particles when branch completes */}
                      {[0, 1, 2, 3].map((p) => (
                        <circle
                          key={p}
                          data-burst
                          data-burst-group={idx}
                          cx={pos.endX}
                          cy={pos.y}
                          r={p % 2 === 0 ? 2.4 : 1.7}
                          fill={p % 2 === 0 ? '#C68A52' : '#B84A20'}
                        />
                      ))}
                    </g>
                  );
                })}
              </svg>

              {/* Main Category Label perched gracefully on the main bough */}
              <div
                className="pointer-events-none absolute"
                style={{
                  left: '6%',
                  top: `${((desktopGeometry.splitY - 76) / desktopGeometry.svgH) * 100}%`,
                }}
              >
                <span className="font-display text-[28px] leading-none text-[#452719] tracking-wide uppercase">
                  {activeCategoryMeta?.label}
                </span>
                <span className="block h-1 w-14 bg-[#C68A52] rounded-full mt-1.5" />
              </div>

              {/* Medium Floating Food Photos & Labels anchored directly at each branch tip */}
              {itemsForDisplayed.map((item, idx) => {
                const pos = desktopGeometry.tipPositions[idx];
                const topPct = (pos.y / desktopGeometry.svgH) * 100;
                const leftPct = ((pos.endX + 20) / desktopGeometry.svgW) * 100;

                return (
                  <div
                    key={item.id}
                    className="absolute -translate-y-1/2 pr-gutter-md max-w-[440px]"
                    style={{
                      top: `${topPct}%`,
                      left: `${leftPct}%`,
                    }}
                  >
                    <div className="flex items-center gap-4">
                      {item.image && (
                        <img
                          data-item-photo
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          loading="lazy"
                          decoding="async"
                          className="w-20 h-20 rounded-full object-cover border-[3px] border-white shadow-botanical-md shrink-0"
                        />
                      )}

                      <div className="min-w-0">
                        <h3
                          data-item-name
                          className="font-display text-[23px] text-[#452719] leading-snug"
                        >
                          {item.name}
                        </h3>

                        <div
                          data-item-meta
                          className="flex flex-wrap items-center gap-x-3.5 gap-y-1 mt-1"
                        >
                          <DietLine item={item} />
                          <span className="font-label text-title-md text-terracotta font-semibold tabular-nums">
                            {item.priceLabel ?? 'Price on enquiry'}
                          </span>
                          <Link
                            to={`/contact?item=${encodeURIComponent(item.name)}`}
                            className="inline-flex items-center gap-1 font-label text-label-md text-sage-dark underline hover:text-terracotta transition-colors"
                          >
                            Enquire
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE & TABLET: Vertical Growing Tree */}
      <div className="lg:hidden relative z-10 px-gutter-md py-gutter-lg flex flex-col gap-2">
        {TREE_CATEGORIES.map((cat) => {
          const isOpen = selectedCategory === cat.id;
          const catItems = MENU_ITEMS.filter((i) => i.category === cat.id);

          return (
            <div key={cat.id} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => handleSelectCategory(cat.id)}
                className={`w-full flex items-center justify-between gap-gutter-sm rounded-full px-gutter-lg py-3 text-left transition-colors ${
                  isOpen
                    ? 'bg-sage-dark text-white shadow-botanical-sm'
                    : 'bg-surface-container-lowest text-[#452719] border border-outline-variant/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      isOpen ? 'bg-[#C68A52] blossom-glow' : 'bg-sage-soft'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-display text-title-md leading-tight">
                      {cat.label}
                    </span>
                    <span
                      className={`block font-body text-[11px] ${
                        isOpen ? 'text-sage-light' : 'text-on-surface-variant'
                      }`}
                    >
                      {CATEGORY_ACCENTS[cat.id]}
                    </span>
                  </div>
                </div>
                <span className="font-label text-label-sm opacity-85 shrink-0">
                  {isOpen ? 'Fold' : `${catItems.length} items`}
                </span>
              </button>

              {isOpen && (
                <MobileCategoryBranch
                  items={catItems}
                  categoryId={cat.id}
                  replayKey={replayKey}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
