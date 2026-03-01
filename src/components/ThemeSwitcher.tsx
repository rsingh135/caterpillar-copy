import { themeOptions, type ThemeName } from '../data/siteContent'

type ThemeSwitcherProps = {
  selectedTheme: ThemeName
  onThemeChange: (theme: ThemeName) => void
}

function ThemeSwitcher({ selectedTheme, onThemeChange }: ThemeSwitcherProps) {
  return (
    <div className="theme-switcher" role="group" aria-label="Theme selector">
      {themeOptions.map((theme) => (
        <button
          key={theme.id}
          type="button"
          className={`theme-pill ${selectedTheme === theme.id ? 'theme-pill-active' : ''}`}
          onClick={() => onThemeChange(theme.id)}
          aria-pressed={selectedTheme === theme.id}
        >
          <span
            className="theme-dot"
            style={{ backgroundColor: theme.accent }}
            aria-hidden="true"
          />
          {theme.label}
        </button>
      ))}
    </div>
  )
}

export default ThemeSwitcher
