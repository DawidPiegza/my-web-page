import { useState } from 'react'
import type { FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import { z } from 'zod'
import { MESSAGE_MAX_LENGTH, contactMessageSchema } from '#/lib/contact-schema'
import { sendContactMessage } from '#/server/contact'
import { rise } from '#/ui/motion'

export const Route = createFileRoute('/contact/')({
  component: ContactPage,
})

type FieldErrors = { email?: string; message?: string }
type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error'

const nextSteps = [
  'You send your email address and message.',
  'I receive your message and read it.',
  'I reply to the email address you provided.',
]

function ContactPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const isSending = status === 'sending'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = contactMessageSchema.safeParse({ email, message })
    if (!result.success) {
      const { fieldErrors: issues } = z.flattenError(result.error)
      setFieldErrors({
        email: issues.email?.[0],
        message: issues.message?.[0],
      })
      return
    }

    setFieldErrors({})
    setStatus('sending')

    try {
      await sendContactMessage({ data: result.data })
      setEmail('')
      setMessage('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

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
        Contact
      </Typography>
      <Typography
        color="textSecondary"
        sx={{ mt: 1.5, maxWidth: '60ch', ...rise(80) }}
      >
        Got a question or a project in mind? Leave your email address and a
        message, and I will reply to the email address you provide.
      </Typography>

      <Grid container spacing={{ xs: 6, md: 8 }} sx={{ mt: { xs: 5, md: 7 } }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            variant="h5"
            component="h2"
            color="textPrimary"
            sx={rise(160)}
          >
            What happens next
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
            {nextSteps.map((step, index) => (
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

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, ...rise(160) }}>
            <Typography variant="h5" component="h2" color="textPrimary">
              Send a message
            </Typography>

            {status === 'sent' && (
              <Alert severity="success" sx={{ mt: 3, ...rise(0) }}>
                Your message has been sent. Thank you, I will get back to you at
                the email address you provided.
              </Alert>
            )}

            {status === 'error' && (
              <Alert severity="error" sx={{ mt: 3, ...rise(0) }}>
                Your message could not be sent. Check your connection and try
                again. Your text has been kept.
              </Alert>
            )}

            <Box
              component="form"
              noValidate
              onSubmit={handleSubmit}
              sx={{
                mt: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
              }}
            >
              <TextField
                name="email"
                label="Email address"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={Boolean(fieldErrors.email)}
                helperText={fieldErrors.email}
                disabled={isSending}
                fullWidth
                required
                sx={rise(240)}
              />

              <TextField
                name="message"
                label="Message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                error={Boolean(fieldErrors.message)}
                helperText={
                  fieldErrors.message ??
                  `${message.length} / ${MESSAGE_MAX_LENGTH}`
                }
                slotProps={{
                  htmlInput: { maxLength: MESSAGE_MAX_LENGTH },
                }}
                disabled={isSending}
                multiline
                minRows={6}
                fullWidth
                required
                sx={rise(320)}
              />

              <Button
                type="submit"
                variant="contained"
                disableElevation
                disabled={isSending}
                sx={{
                  alignSelf: { xs: 'stretch', sm: 'flex-start' },
                  ...rise(400),
                }}
              >
                {isSending ? 'Sending…' : 'Send message'}
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
