import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'
import { useTheme } from '@/hooks/use-theme'

export function ModeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'
  const label = t(isDark ? ui.switchToLight : ui.switchToDark)

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={label} title={label}>
      {isDark ? <Sun /> : <Moon />}
    </Button>
  )
}
