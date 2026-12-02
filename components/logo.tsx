import { cn } from '@/lib/utils';

// The LJ monogram: an upright L and an italic J from Instrument Serif (as outlines, so it
// renders the same everywhere) with a volt dot, the same light as the status pill.
const VIEW_BOX = '9 -730 779 955';
const L_PATH =
  'M34.0 0.0Q19.0 0.0 19.0 -11.0Q19.0 -20.0 32.0 -23.0L55.0 -27.0Q76.0 -31.0 82.5 -38.0Q89.0 -45.0 89.0 -66.0V-654.0Q89.0 -675.0 82.5 -682.0Q76.0 -689.0 55.0 -693.0L32.0 -697.0Q19.0 -700.0 19.0 -709.0Q19.0 -720.0 34.0 -720.0H217.0Q232.0 -720.0 232.0 -708.0Q232.0 -699.0 221.0 -697.0L194.0 -693.0Q173.0 -690.0 166.5 -682.0Q160.0 -674.0 160.0 -653.0V-93.0Q160.0 -57.0 180.5 -41.0Q201.0 -25.0 232.0 -25.0Q255.0 -25.0 279.5 -34.5Q304.0 -44.0 324.0 -70.5Q344.0 -97.0 354.0 -148.0L367.0 -215.0Q370.0 -228.0 382.0 -228.0Q396.0 -228.0 394.0 -211.0L382.0 -23.0Q380.0 0.0 357.0 0.0Z';
const J_PATH =
  'M284.0 215.0Q256.0 215.0 238.5 200.0Q221.0 185.0 221.0 161.0Q221.0 141.0 233.0 125.0Q245.0 109.0 266.0 109.0Q284.0 109.0 291.0 119.0Q298.0 129.0 300.5 142.0Q303.0 155.0 307.5 165.0Q312.0 175.0 325.0 175.0Q344.0 175.0 359.5 153.0Q375.0 131.0 384.0 91.0L556.0 -654.0Q561.0 -675.0 556.0 -682.0Q551.0 -689.0 531.0 -693.0L511.0 -697.0Q498.0 -700.0 498.0 -708.0Q498.0 -720.0 516.0 -720.0H694.0Q708.0 -720.0 708.0 -710.0Q708.0 -699.0 688.0 -696.0L668.0 -693.0Q646.0 -690.0 638.0 -682.5Q630.0 -675.0 625.0 -654.0L484.0 -44.0Q456.0 76.0 402.5 145.5Q349.0 215.0 284.0 215.0Z';

type LogoMarkProps = {
  className?: string;
  /** Accessible name. Omit when the mark sits next to visible text or inside a labelled link. */
  title?: string;
};

/** The monogram in currentColor. Its dot swells when a parent with `group` is hovered. */
export function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      viewBox={VIEW_BOX}
      className={cn('h-6 w-auto overflow-visible', className)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path fill="currentColor" d={L_PATH} />
      <path fill="currentColor" d={J_PATH} />
      <circle
        cx={686.0}
        cy={-92}
        r={92}
        strokeWidth={14}
        className="origin-center fill-volt stroke-volt-text transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] [transform-box:fill-box] group-hover:scale-[1.35] motion-reduce:transition-none"
      />
    </svg>
  );
}
