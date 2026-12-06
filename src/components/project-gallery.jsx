import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from 'cn'
import { PhoneMockup } from '@/components/phone-mockup'
import { Button } from '@/components/ui/button'
import { ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The screenshot carousel shown inside the project dialog: a phone with a swipeable
// (scroll-snap) track, arrows, dots, arrow-key navigation and a list of screen names.
export function ProjectGallery({ screens }) {
  const { t } = useLanguage()
  const trackRef = useRef(null)
  const listRef = useRef(null)
  // Where the track is heading. Arrow presses step from here rather than from `index`,
  // which only catches up once the smooth scroll lands, so quick repeated presses all count.
  const targetRef = useRef(0)
  const [index, setIndex] = useState(0)
  const last = screens.length - 1

  const goTo = useCallback((i) => {
    const track = trackRef.current
    if (!track) return
    const target = Math.max(0, Math.min(i, screens.length - 1))
    targetRef.current = target
    track.scrollTo({
      left: target * track.clientWidth,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [screens.length])

  // The scroll position is the single source of truth, so swiping, arrows and the list stay in sync.
  const handleScroll = () => {
    const track = trackRef.current
    if (!track || !track.clientWidth) return
    const current = Math.round(track.scrollLeft / track.clientWidth)
    setIndex(current)
    // A swipe that ends somewhere else becomes the new target once the track settles.
    if (Math.abs(track.scrollLeft - current * track.clientWidth) < 2) targetRef.current = current
  }

  // The gallery only exists while the dialog is open, so a window listener is safe here.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goTo(targetRef.current + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goTo(targetRef.current - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo])

  // On mobile the screen list is a sideways-scrolling row: keep the active pill in view.
  // Scrolling the list itself (not scrollIntoView) avoids also scrolling the dialog.
  useEffect(() => {
    const list = listRef.current
    const item = list?.children[index]
    if (!list || !item || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [index])

  return (
    <div className="grid items-center gap-6 md:grid-cols-[auto_1fr] md:gap-8">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={() => goTo(targetRef.current - 1)}
            disabled={index === 0}
            aria-label={t(ui.projects.previous)}
          >
            <ChevronLeft />
          </Button>

          <PhoneMockup className="h-[min(58dvh,560px)] md:h-[min(72dvh,640px)]">
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {screens.map((screen, i) => (
                <img
                  key={screen.src}
                  src={screen.src}
                  alt={t(screen.caption)}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  draggable="false"
                  aria-hidden={i !== index}
                  className="h-full w-full shrink-0 snap-center snap-always object-cover object-top select-none"
                />
              ))}
            </div>
          </PhoneMockup>

          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={() => goTo(targetRef.current + 1)}
            disabled={index === last}
            aria-label={t(ui.projects.next)}
          >
            <ChevronRight />
          </Button>
        </div>

        {/* Dots */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {screens.map((screen, i) => (
            <button
              key={screen.src}
              type="button"
              tabIndex={-1}
              onClick={() => goTo(i)}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-5 bg-foreground' : 'w-1.5 bg-foreground/25 hover:bg-foreground/50'
              )}
            />
          ))}
        </div>
      </div>

      {/* Screen list: a vertical list beside the phone on desktop, a row of pills below it on mobile */}
      <ol ref={listRef} className="relative -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {screens.map((screen, i) => (
          <li key={screen.src} className="shrink-0">
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index ? 'step' : undefined}
              aria-label={`${t(ui.projects.goToScreen)} ${i + 1}: ${t(screen.caption)}`}
              className={cn(
                'flex w-full items-center gap-3 rounded-full border px-3 py-1.5 text-left text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:rounded-lg md:border-transparent md:py-2',
                i === index
                  ? 'border-foreground bg-foreground text-background md:border-transparent md:bg-accent md:text-accent-foreground md:font-medium'
                  : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
              )}
            >
              <span className="hidden w-5 text-xs tabular-nums opacity-60 md:inline">
                {String(i + 1).padStart(2, '0')}
              </span>
              {t(screen.caption)}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
