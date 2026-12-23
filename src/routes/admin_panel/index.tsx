import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { Box, Button, Container, Typography } from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { enqueueSnackbar } from 'notistack'
import { useContext } from 'react'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { ContactMessagesInbox } from '#/components/ContactMessagesInbox/ContactMessagesInbox'
import { rise } from '#/ui/motion'
import { logoutUserFunction } from '#/utils/functions/logoutUser.function'
import { SESSION_QUERY_KEY, useSession } from '#/utils/hooks/useSession'
import { getSessionFunction } from '#/utils/functions/session.function'

export const Route = createFileRoute('/admin_panel/')({
  beforeLoad: async () => {
    const session = await getSessionFunction()
    if (!session) {
      throw redirect({ to: '/login_page' })
    }
  },
  component: AdminPanelPage,
})

function AdminPanelPage() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: session } = useSession()

  const logout = useMutation({
    mutationFn: () => logoutUserFunction(),
    onError: (error) => {
      enqueueSnackbar(error.message, { variant: 'error' })
    },
    onSuccess: async () => {
      queryClient.setQueryData(SESSION_QUERY_KEY, null)
      await navigate({ to: '/login_page' })
    },
  })

  return (
    <Container
      component="main"
      maxWidth="lg"
      sx={{
        pt: { xs: 12, md: 16 },
        pb: { xs: 8, md: 12 },
        px: { xs: 3, md: 2 },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box>
          <Typography
            component="h1"
            color="textPrimary"
            sx={{
              fontSize: { xs: 'h4.fontSize', lg: 'h2.fontSize' },
              ...rise(0),
            }}
          >
            {isPL ? 'Panel admina' : 'Admin panel'}
          </Typography>
          {session && (
            <Typography
              color="textSecondary"
              sx={{ mt: 1.5, maxWidth: '60ch', ...rise(80) }}
            >
              {isPL
                ? `Zalogowano jako ${session.email}.`
                : `Logged in as ${session.email}.`}
            </Typography>
          )}
        </Box>
        <Button
          variant="outlined"
          size="small"
          endIcon={<LogoutIcon />}
          loading={logout.isPending}
          loadingPosition="end"
          onClick={() => logout.mutate()}
          sx={rise(160)}
        >
          {isPL ? 'Wyloguj się' : 'Log out'}
        </Button>
      </Box>
      <ContactMessagesInbox />
    </Container>
  )
}
