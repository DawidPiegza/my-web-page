import { createFileRoute } from '@tanstack/react-router'
import { Box, Container, Grid, Typography } from '@mui/material'
import { rise } from '#/ui/motion'

export const Route = createFileRoute('/about_me/')({
  component: RouteComponent,
})

const facts = [
  'Based in Kraków, Poland',
  'Junior network administrator',
  'Works for an ISP',
]

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

function ImagePlaceholder({ label, ratio }: { label: string; ratio: string }) {
  return (
    <Box
      role="img"
      aria-label={label}
      sx={{
        width: '100%',
        aspectRatio: ratio,
        display: 'grid',
        placeItems: 'center',
        p: 2,
        textAlign: 'center',
        border: 1,
        borderStyle: 'dashed',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        typography: 'caption',
      }}
    >
      {label}
    </Box>
  )
}

function RouteComponent() {
  return (
    <Container
      component="main"
      maxWidth="lg"
      sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 } }}
    >
      <Typography
        variant="h2"
        component="h1"
        color="textPrimary"
        sx={{ mb: { xs: 4, md: 6 }, ...rise(0) }}
      >
        About
      </Typography>

      <Grid container spacing={{ xs: 4, md: 8 }}>
        <Grid size={{ xs: 12, md: 4 }} sx={rise(160)}>
          <ImagePlaceholder label="Portrait photo placeholder" ratio="4 / 5" />
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: 3 }}>
            {facts.map((fact) => (
              <Typography
                key={fact}
                component="li"
                variant="body2"
                color="text.secondary"
                sx={{
                  py: 1,
                  borderTop: 1,
                  borderColor: 'divider',
                  '&:last-child': {
                    borderBottom: 1,
                    borderBottomColor: 'divider',
                  },
                }}
              >
                {fact}
              </Typography>
            ))}
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }} sx={rise(240)}>
          <Box component="section" sx={{ maxWidth: '65ch' }}>
            <Typography
              variant="h4"
              component="h2"
              color="textPrimary"
              gutterBottom
            >
              Background
            </Typography>
            <Typography
              component="p"
              variant="body1"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              {lorem}
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {lorem}
            </Typography>
          </Box>

          <Box
            component="section"
            sx={{ maxWidth: '65ch', mt: { xs: 6, md: 8 } }}
          >
            <Typography
              variant="h4"
              component="h2"
              color="textPrimary"
              gutterBottom
            >
              Network administration
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {lorem}
            </Typography>
          </Box>

          <Box
            component="section"
            sx={{ maxWidth: '65ch', mt: { xs: 6, md: 8 } }}
          >
            <Typography
              variant="h4"
              component="h2"
              color="textPrimary"
              gutterBottom
            >
              Web development
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {lorem}
            </Typography>
          </Box>

          <Box component="section" sx={{ mt: { xs: 6, md: 8 } }}>
            <Typography
              variant="h4"
              component="h2"
              color="textPrimary"
              gutterBottom
            >
              Certificates
            </Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              {[1, 2, 3, 4].map((n) => (
                <Grid key={n} size={{ xs: 12, sm: 6 }}>
                  <ImagePlaceholder
                    label={`Certificate ${n} image placeholder`}
                    ratio="4 / 3"
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}
