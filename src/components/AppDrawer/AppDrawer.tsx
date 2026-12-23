import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import PersonIcon from '@mui/icons-material/Person'
import ContactPageIcon from '@mui/icons-material/ContactPage'
import LoginIcon from '@mui/icons-material/Login'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import CloseIcon from '@mui/icons-material/Close'
import { useContext } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { useSession } from '#/utils/hooks/useSession'

interface IAppDrawerProps {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export function AppDrawer({ open, setOpen }: IAppDrawerProps) {
  const navigate = useNavigate()
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const { data: session } = useSession()

  const drawerList = [
    { text: isPL ? 'Start' : 'Home', navigationLink: '/', icon: <HomeIcon /> },
    {
      text: isPL ? 'O mnie' : 'About',
      navigationLink: '/about_me',
      icon: <PersonIcon />,
    },
    {
      text: isPL ? 'Kontakt' : 'Contact',
      navigationLink: '/contact',
      icon: <ContactPageIcon />,
    },
    session
      ? {
          text: isPL ? 'Panel admina' : 'Admin panel',
          navigationLink: '/admin_panel',
          icon: <AdminPanelSettingsIcon />,
        }
      : {
          text: isPL ? 'Logowanie' : 'Log in',
          navigationLink: '/login_page',
          icon: <LoginIcon />,
        },
  ]

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      slotProps={{
        paper: {
          sx: {
            width: { xs: 'min(320px, 85vw)', sm: 320 },
            boxSizing: 'border-box',
            borderRight: 1,
            borderColor: 'divider',
            backgroundImage: 'none',
          },
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2.5,
            py: 2.5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              aria-hidden="true"
              sx={{
                display: 'grid',
                placeItems: 'center',
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontSize: '0.95rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              DP
            </Box>
            <Box>
              <Typography variant="body1">Dawid Piegza</Typography>
              <Typography variant="caption" color="text.secondary">
                {isPL ? 'Administrator sieci' : 'Network administrator'}
              </Typography>
            </Box>
          </Box>
          <IconButton
            aria-label={
              isPL ? 'Zamknij menu nawigacji' : 'Close navigation menu'
            }
            onClick={() => setOpen(false)}
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider />

        <Box
          component="nav"
          aria-label={isPL ? 'Główna nawigacja' : 'Main navigation'}
          sx={{ px: 1.5, py: 2 }}
        >
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ px: 1.5, letterSpacing: '0.12em' }}
          >
            {isPL ? 'Nawigacja' : 'Navigation'}
          </Typography>
          <List disablePadding sx={{ mt: 1 }}>
            {drawerList.map((item) => (
              <ListItemButton
                key={item.text}
                dense
                onClick={() => {
                  setOpen(false)
                  navigate({ to: item.navigationLink })
                }}
                sx={{
                  minHeight: 46,
                  px: 1.5,
                  mb: 0.5,
                  borderRadius: 1.5,
                  color: 'text.secondary',
                  transition: 'background-color 160ms ease, color 160ms ease',
                  '&:hover': {
                    bgcolor: 'action.hover',
                    color: 'text.primary',
                  },
                  '&:focus-visible': {
                    outline: '2px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 1,
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            ))}
          </List>
        </Box>

        <Box sx={{ mt: 'auto' }}>
          <Divider />
          <Box sx={{ px: 3, py: 2 }}>
            <Typography variant="caption" color="text.secondary">
              {isPL ? 'Kraków, Polska' : 'Kraków, Poland'}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  )
}
