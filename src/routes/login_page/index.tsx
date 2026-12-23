import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import { useContext, useEffect, useRef, useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { enqueueSnackbar } from 'notistack'
import { z } from 'zod'
import LoginIcon from '@mui/icons-material/Login'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { EASE_OUT, reveal, rise } from '#/ui/motion'
import { loginUserFunction } from '#/utils/functions/loginUser.function'
import { AuthError } from '#/utils/authErrors'
import { SESSION_QUERY_KEY } from '#/utils/hooks/useSession'

export const Route = createFileRoute('/login_page/')({
  component: LoginPage,
})

function LoginPage() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [showPassword, setShowPassword] = useState(false)

  const steps = isPL
    ? [
        'Podajesz adres e-mail i hasło.',
        'Sesja zapisuje się w ciasteczku i wygasa po 7 dniach.',
        'Przechodzisz do panelu administratora.',
      ]
    : [
        'You enter your email address and password.',
        'The session is stored in a cookie and expires after 7 days.',
        'You go to the admin panel.',
      ]

  const loginSchema = z.object({
    email: z.email(
      isPL ? 'Nieprawidłowy adres e-mail' : 'Invalid email address',
    ),
    password: z.string().min(1, isPL ? 'Podaj hasło' : 'Enter your password'),
    turnstileToken: z
      .string()
      .min(
        1,
        isPL ? 'Token Turnstile jest wymagany' : 'Turnstile token is required',
      ),
  })

  const turnstileWidgetId = useRef<string>(undefined)

  const login = useMutation({
    mutationFn: (data: {
      email: string
      password: string
      turnstileToken: string
    }) => loginUserFunction({ data }),
    onError: (error) => {
      let message = error.message
      if (message === AuthError.InvalidCredentials) {
        message = isPL
          ? 'Nieprawidłowy adres e-mail lub hasło'
          : 'Invalid email or password'
      } else if (message === AuthError.TurnstileFailed) {
        message = isPL
          ? 'Weryfikacja nie powiodła się. Spróbuj ponownie'
          : 'Verification failed. Please try again'
      } else if (message === AuthError.TooManyRequests) {
        message = isPL
          ? 'Zbyt wiele prób. Spróbuj ponownie za kilka minut'
          : 'Too many attempts. Please try again in a few minutes'
      }
      enqueueSnackbar(message, { variant: 'error' })
      // A Turnstile token is single-use, so a new one is needed for every attempt
      form.setFieldValue('turnstileToken', '')
      if (turnstileWidgetId.current) {
        window.turnstile?.reset(turnstileWidgetId.current)
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY })
      navigate({ to: '/admin_panel' })
    },
  })

  const form = useForm({
    defaultValues: { email: '', password: '', turnstileToken: '' },
    validators: { onBlur: loginSchema, onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      await login.mutateAsync(value)
    },
  })

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined
    const render = () => {
      if (!window.turnstile) return false
      turnstileWidgetId.current = window.turnstile.render(
        '#turnstile-container',
        {
          sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
          callback: (token: string) => {
            form.setFieldValue('turnstileToken', token)
          },
          'expired-callback': () => form.setFieldValue('turnstileToken', ''),
        },
      )
      return true
    }
    if (!render()) {
      interval = setInterval(() => {
        if (render()) clearInterval(interval)
      }, 100)
    }
    return () => {
      clearInterval(interval)
      if (turnstileWidgetId.current) {
        window.turnstile?.remove(turnstileWidgetId.current)
        turnstileWidgetId.current = undefined
      }
    }
  }, [])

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
      <Typography
        component="h1"
        color="textPrimary"
        sx={{
          fontSize: { xs: 'h4.fontSize', lg: 'h2.fontSize' },
          ...rise(0),
        }}
      >
        {isPL ? 'Logowanie' : 'Log in'}
      </Typography>
      <Typography
        color="textSecondary"
        sx={{ mt: 1.5, maxWidth: '60ch', ...rise(80) }}
      >
        {isPL
          ? 'Dostęp do panelu administratora. Zaloguj się adresem e-mail i hasłem konta.'
          : 'Access to the admin panel. Log in with your account email address and password.'}
      </Typography>
      <Grid container spacing={{ xs: 6, md: 8 }} sx={{ mt: { xs: 5, md: 7 } }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            variant="h5"
            component="h2"
            color="textPrimary"
            sx={rise(160)}
          >
            {isPL ? 'Jak to działa' : 'How it works'}
          </Typography>
          <Box
            component="ol"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,
              mt: 2,
              display: 'grid',
              gap: 2,
              ...rise(240),
            }}
          >
            {steps.map((step, index) => (
              <Box
                component="li"
                key={step}
                sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 32,
                    height: 32,
                    flexShrink: 0,
                    display: 'grid',
                    placeItems: 'center',
                    borderRadius: '50%',
                    border: 1,
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    typography: 'body2',
                    fontWeight: 700,
                  }}
                >
                  {index + 1}
                </Box>
                <Typography color="text.secondary">{step}</Typography>
              </Box>
            ))}
          </Box>
        </Grid>

        <Grid
          size={{ xs: 12, md: 7 }}
          component="form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit(e)
          }}
        >
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, ...rise(160) }}>
            <Typography variant="h5" component="h2" color="textPrimary">
              {isPL ? 'Zaloguj się' : 'Sign in'}
            </Typography>
            <form.Field
              name="email"
              children={(field) => (
                <TextField
                  label={isPL ? 'Adres e-mail' : 'Email address'}
                  type="email"
                  autoComplete="username"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors
                    .map((err) => String(err?.message))
                    .join(', ')}
                  fullWidth
                  margin="normal"
                />
              )}
            />
            <form.Field
              name="password"
              children={(field) => (
                <TextField
                  label={isPL ? 'Hasło' : 'Password'}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors
                    .map((err) => String(err?.message))
                    .join(', ')}
                  fullWidth
                  margin="normal"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            edge="end"
                            aria-label={
                              showPassword
                                ? isPL
                                  ? 'Ukryj hasło'
                                  : 'Hide password'
                                : isPL
                                  ? 'Pokaż hasło'
                                  : 'Show password'
                            }
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword((prev) => !prev)}
                            onMouseDown={(e) => e.preventDefault()}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />
            <form.Subscribe
              selector={(state) => ({
                verified: state.values.turnstileToken !== '',
              })}
              children={({ verified }) => (
                <>
                  <Box sx={reveal(!verified)} inert={verified}>
                    <Box>
                      <Box id="turnstile-container" sx={{ pt: 1 }} />
                    </Box>
                  </Box>
                  <Box sx={reveal(verified, 220)} inert={!verified}>
                    <Box sx={{ pt: 1 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        disableElevation
                        size="small"
                        endIcon={<LoginIcon />}
                        loading={login.isPending}
                        loadingPosition="end"
                        sx={{
                          clipPath: verified
                            ? 'inset(0 0 0 0)'
                            : 'inset(0 100% 0 0)',
                          transition: `clip-path 500ms ${EASE_OUT} 300ms`,
                          '@media (prefers-reduced-motion: reduce)': {
                            clipPath: 'none',
                            transition: 'none',
                          },
                        }}
                      >
                        {isPL ? 'Zaloguj się' : 'Log in'}
                      </Button>
                    </Box>
                  </Box>
                </>
              )}
            />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
