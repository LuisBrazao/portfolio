import { Button } from '@/components/ui/button'
import { ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

// Flags are inline SVGs because flag emoji don't render on Windows. Both use a 3:2 box.
// The svg gets size-full (the Button shrinks any svg without a size- class to 16px); the span sets the box.
const flagClass = 'size-full'
const flagBox = 'block h-4 w-6 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0/0.15)]'

function PortugalFlag() {
  return (
    <svg viewBox="0 0 600 400" aria-hidden="true" className={flagClass}>
      <rect width="240" height="400" fill="#046a38" />
      <rect x="240" width="360" height="400" fill="#da291c" />
      <circle cx="240" cy="200" r="80" fill="none" stroke="#ffe900" strokeWidth="16" />
      <path d="M195 150h90v60a45 45 0 0 1-90 0z" fill="#fff" />
      <path d="M207 162h66v48a33 33 0 0 1-66 0z" fill="#da291c" />
    </svg>
  )
}

function UkFlag() {
  return (
    // 2:1 flag cropped to the shared 3:2 box.
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={flagClass}>
      <clipPath id="uk-flag-diagonals">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-flag-diagonals)" stroke="#c8102e" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  )
}

// Shows the flag of the language you'll switch to, like the theme toggle shows the mode you'll switch to.
export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage()
  const label = t(ui.switchLanguage)

  return (
    <Button variant="ghost" size="icon" onClick={toggleLanguage} aria-label={label} title={label}>
      <span className={flagBox}>{language === 'en' ? <PortugalFlag /> : <UkFlag />}</span>
    </Button>
  )
}
