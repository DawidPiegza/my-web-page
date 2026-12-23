import Switch from '@mui/material/Switch'
import ModeNightIcon from '@mui/icons-material/ModeNight'
import LightModeIcon from '@mui/icons-material/LightMode'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { Link } from '@tanstack/react-router'
import { useContext } from 'react'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { useSession } from '#/utils/hooks/useSession'

interface INavbarProps {
  currentTheme: 'light' | 'dark'
  setCurrentTheme: (theme: 'light' | 'dark') => void
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export function Navbar({
  currentTheme,
  setCurrentTheme,
  setOpen,
}: INavbarProps) {
  const { language, setPlLanguage, setEngLanguage } =
    useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'

  const navLinks = [
    { label: isPL ? 'Start' : 'Home', to: '/' },
    { label: isPL ? 'O mnie' : 'About', to: '/about_me' },
    { label: isPL ? 'Kontakt' : 'Contact', to: '/contact' },
  ]
  const { data: session } = useSession()
  const accountLink = session
    ? { label: isPL ? 'Panel admina' : 'Admin panel', to: '/admin_panel' }
    : { label: isPL ? 'Logowanie' : 'Log in', to: '/login_page' }
  const desktopLinks = [...navLinks, accountLink]

  return (
    <AppBar
      position="fixed"
      color="default"
      sx={{
        boxShadow: 'none',
        borderBottom: 1,
        borderColor: 'divider',
        backgroundImage: 'none',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Tooltip
            title={isPL ? 'Przełącz menu nawigacji' : 'Toggle navigation menu'}
          >
            <IconButton
              size="small"
              color="inherit"
              aria-label={
                isPL ? 'Przełącz menu nawigacji' : 'Toggle navigation menu'
              }
              onClick={() => setOpen((prevState) => !prevState)}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                p: 0.5,
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Tooltip>
          <Box
            component="nav"
            aria-label={isPL ? 'Główna nawigacja' : 'Main navigation'}
            sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}
          >
            {desktopLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === '/' }}
                activeProps={{ 'aria-current': 'page' }}
                style={{ textDecoration: 'none' }}
              >
                {({ isActive }: { isActive: boolean }) => (
                  <Box
                    component="span"
                    sx={{
                      display: 'inline-block',
                      px: 1.5,
                      py: 0.75,
                      borderRadius: 2,
                      typography: 'body2',
                      fontWeight: 600,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      transition:
                        'color 160ms ease, background-color 160ms ease',
                      '&:hover': {
                        color: 'text.primary',
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    {link.label}
                  </Box>
                )}
              </Link>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <ToggleButtonGroup
            size="small"
            exclusive
            value={language.appLanguage}
            aria-label={isPL ? 'Język' : 'Language'}
            onChange={(_event, value: 'PL' | 'ENG' | null) => {
              if (value === 'PL') setPlLanguage()
              if (value === 'ENG') setEngLanguage()
            }}
            sx={{ height: 36 }}
          >
            {[
              { value: 'PL', label: 'PL', lang: 'pl' },
              { value: 'ENG', label: 'EN', lang: 'en' },
            ].map((option) => (
              <ToggleButton
                key={option.value}
                value={option.value}
                lang={option.lang}
                sx={{ px: 1.25, fontWeight: 700 }}
              >
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              px: 1,
              border: 1,
              borderColor: 'divider',
              borderRadius: 3,
              bgcolor: 'background.paper',
            }}
            role="group"
            aria-label={isPL ? 'Ustawienia motywu' : 'Theme settings'}
          >
            <LightModeIcon
              aria-hidden="true"
              sx={{
                fontSize: 19,
                color:
                  currentTheme === 'light' ? 'warning.main' : 'text.secondary',
              }}
            />
            <Switch
              size="small"
              checked={currentTheme === 'dark'}
              onChange={(event) =>
                setCurrentTheme(event.target.checked ? 'dark' : 'light')
              }
              slotProps={{
                input: { 'aria-label': isPL ? 'Tryb ciemny' : 'Dark mode' },
              }}
            />
            <ModeNightIcon
              aria-hidden="true"
              sx={{
                fontSize: 19,
                color:
                  currentTheme === 'dark' ? 'primary.main' : 'text.secondary',
              }}
            />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
