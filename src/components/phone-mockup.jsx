import { cn } from 'cn'

// A CSS-only iPhone frame. Every size is a percentage, so the same frame works as a
// small card thumbnail and as the large phone in the gallery: just set its width.
// The screenshots already include the iOS status bar, so the frame only adds the
// dynamic island, which sits in the empty middle of that bar.
export function PhoneMockup({ className, screenClassName, children }) {
  return (
    <div
      className={cn(
        'relative aspect-[472/1024] rounded-[15%/7%] bg-neutral-900 p-[3.5%] shadow-2xl ring-1 ring-neutral-700/60 dark:bg-neutral-950 dark:ring-neutral-400/50',
        className
      )}
    >
      {/* Side buttons: action + volume on the left, power on the right */}
      <span aria-hidden="true" className="absolute top-[16%] -left-[1.2%] h-[4%] w-[1.2%] rounded-l-sm bg-neutral-800" />
      <span aria-hidden="true" className="absolute top-[23%] -left-[1.2%] h-[7%] w-[1.2%] rounded-l-sm bg-neutral-800" />
      <span aria-hidden="true" className="absolute top-[31.5%] -left-[1.2%] h-[7%] w-[1.2%] rounded-l-sm bg-neutral-800" />
      <span aria-hidden="true" className="absolute top-[25%] -right-[1.2%] h-[11%] w-[1.2%] rounded-r-sm bg-neutral-800" />

      <div
        className={cn(
          'relative h-full w-full overflow-hidden rounded-[12%/5.6%] bg-white',
          screenClassName
        )}
      >
        {children}
        {/* Dynamic island */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[1.3%] left-1/2 z-10 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  )
}
