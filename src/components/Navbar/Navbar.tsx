import Switch from '@mui/material/Switch'
import ModeNightIcon from '@mui/icons-material/ModeNight'
import LightModeIcon from '@mui/icons-material/LightMode'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'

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
        }}
      >
        <Tooltip title="Toggle navigation menu">
          <IconButton
            size="small"
            color="inherit"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((prevState) => !prevState)}
            sx={{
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
          aria-label="Theme settings"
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
            slotProps={{ input: { 'aria-label': 'Dark mode' } }}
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
      </Toolbar>
    </AppBar>
  )
}
