import { createFileRoute } from '@tanstack/react-router'
import { sendMessageFunction } from '#/utils/functions/sendMessage.function'
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import { useContext, useEffect, useRef } from 'react'
import { EASE_OUT, reveal, rise } from '#/ui/motion'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import { useForm } from '@tanstack/react-form'
import { createContactMessageSchema } from '#/db/schema/message'
import { useMutation } from '@tanstack/react-query'
import { AuthError } from '#/utils/authErrors'
import { enqueueSnackbar } from 'notistack'
import SendIcon from '@mui/icons-material/Send'

export const Route = createFileRoute('/contact/')({
  component: ContactPage,
})

function ContactPage() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const steps = isPL
    ? [
        'Wysyłasz adres e-mail i wiadomość.',
        'Ja otrzymuję wiadomość i ją czytam.',
        'Odpowiadam na podany adres e-mail.',
      ]
    : [
        'You send your email address and message.',
        'I receive your message and read it.',
        'I reply to the email address you provided.',
      ]

  const contactMessageSchema = createContactMessageSchema(language.appLanguage)

  const turnstileWidgetId = useRef<string>(undefined)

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

  const sendMessage = useMutation({
    mutationFn: async (data: {
      lang: 'PL' | 'ENG'
      email: string
      message: string
      turnstileToken: string
    }) => {
      return sendMessageFunction({ data })
    },
    onError: (error) => {
      enqueueSnackbar(
        error.message === AuthError.TurnstileFailed
          ? isPL
            ? 'Weryfikacja nie powiodła się. Spróbuj ponownie'
            : 'Verification failed. Please try again'
          : error.message === AuthError.TooManyRequests
            ? isPL
              ? 'Zbyt wiele wiadomości. Spróbuj ponownie później'
              : 'Too many messages. Please try again later'
            : error.message,
        { variant: 'error' },
      )
    },
    onSettled: () => {
      // A Turnstile token is single-use, so a new one is needed for every attempt
      form.setFieldValue('turnstileToken', '')
      if (turnstileWidgetId.current) {
        window.turnstile?.reset(turnstileWidgetId.current)
      }
    },
    onSuccess: () => {
      enqueueSnackbar(
        isPL ? 'Wiadomość wysłana pomyślnie' : 'Message sent successfully',
        { variant: 'success' },
      )
    },
  })

  const form = useForm({
    defaultValues: {
      email: '',
      message: '',
      turnstileToken: '',
    },
    validators: {
      onBlur: contactMessageSchema,
      onSubmit: contactMessageSchema,
    },
    onSubmit: async ({ value }) => {
      await sendMessage.mutateAsync({
        lang: language.appLanguage,
        email: value.email,
        message: value.message,
        turnstileToken: value.turnstileToken,
      })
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
      <Typography
        component="h1"
        color="textPrimary"
        sx={{
          fontSize: {
            xs: 'h4.fontSize',
            lg: 'h2.fontSize',
          },
          ...rise(0),
        }}
      >
        {isPL ? 'Kontakt' : 'Contact'}
      </Typography>
      <Typography
        color="textSecondary"
        sx={{ mt: 1.5, maxWidth: '60ch', ...rise(80) }}
      >
        {isPL
          ? 'Masz pytanie lub projekt na myśli? Zostaw adres e-mail i wiadomość, a odpowiem na podany adres.'
          : 'Got a question or a project in mind? Leave your email address and a message, and I will reply to the email address you provide.'}
      </Typography>
      <Grid container spacing={{ xs: 6, md: 8 }} sx={{ mt: { xs: 5, md: 7 } }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            variant="h5"
            component="h2"
            color="textPrimary"
            sx={rise(160)}
          >
            {isPL ? 'Co dalej' : 'What happens next'}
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
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit(e)
          }}
        >
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, ...rise(160) }}>
            <Typography variant="h5" component="h2" color="textPrimary">
              {isPL ? 'Napisz wiadomość' : 'Send a message'}
            </Typography>
            <form.Field
              name="email"
              children={(field) => (
                <TextField
                  label={isPL ? 'Adres e-mail' : 'Email address'}
                  type="email"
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
              name="message"
              children={(field) => (
                <TextField
                  label={isPL ? 'Wiadomość' : 'Message'}
                  type="text"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors
                    .map((err) => String(err?.message))
                    .join(', ')}
                  fullWidth
                  margin="normal"
                  multiline
                  rows={4}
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
                        endIcon={<SendIcon />}
                        loading={sendMessage.isPending}
                        loadingPosition="end"
                        sx={{
                          alignSelf: { xs: 'stretch', sm: 'flex-start' },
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
                        {isPL ? 'Wyślij wiadomość' : 'Send message'}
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
