import { createFileRoute } from '@tanstack/react-router'
import { Box, Container, Grid, Typography } from '@mui/material'
import { useContext } from 'react'
import { rise } from '#/ui/motion'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'
import me_portrait from '#/../public/me_main_photo.png'

export const Route = createFileRoute('/about_me/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'
  const facts = isPL
    ? [
        'Mieszkam w Krakowie',
        'Młodszy administrator sieci',
        'Pracuję u operatora ISP',
      ]
    : [
        'Based in Kraków, Poland',
        'Junior network administrator',
        'Works for an ISP',
      ]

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
        {isPL ? 'O mnie' : 'About'}
      </Typography>

      <Grid container spacing={{ xs: 4, md: 8 }}>
        <Grid size={{ xs: 12, md: 4 }} sx={rise(160)}>
          <Box
            component="img"
            src={me_portrait}
            alt={isPL ? 'Portret Dawida Piegzy' : 'Portrait of Dawid Piegza'}
            sx={{
              display: 'block',
              width: '100%',
              aspectRatio: '4 / 5',
              objectFit: 'cover',
              borderRadius: 2,
              border: 1,
              borderColor: 'divider',
            }}
          />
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
              {isPL ? 'Tło zawodowe' : 'Background'}
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {isPL
                ? 'Jestem młodszym administratorem sieci z Krakowa i pracuję u operatora usług internetowych (ISP). Administrowanie sieciami to mój główny obszar zawodowy.'
                : 'I am a junior network administrator based in Kraków, Poland, and I work for an Internet service provider (ISP). Network administration is my primary professional focus.'}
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
              {isPL ? 'Administrowanie sieciami' : 'Network administration'}
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {isPL
                ? 'Administrowanie sieciami to mój główny obszar pracy. Szczegółowy opis obowiązków i doświadczenia pojawi się tutaj.'
                : 'Network administration is my main area of work. A detailed description of my responsibilities and experience will be added here.'}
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
              {isPL ? 'Tworzenie stron internetowych' : 'Web development'}
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {isPL
                ? 'Tworzenie stron internetowych to moja kompetencja uzupełniająca. Mam w tym obszarze solidne podstawy i wykorzystuję je obok pracy w sieciach.'
                : 'Web development is my supporting skill. I have a solid foundation in it and use it alongside my network work.'}
            </Typography>
          </Box>

          <Box component="section" sx={{ mt: { xs: 6, md: 8 } }}>
            <Typography
              variant="h4"
              component="h2"
              color="textPrimary"
              gutterBottom
            >
              {isPL ? 'Certyfikaty' : 'Certificates'}
            </Typography>
            <Typography component="p" variant="body1" color="text.secondary">
              {isPL
                ? 'Posiadam certyfikaty zawodowe. Ich nazwy, daty i wystawcy zostaną tutaj podane po potwierdzeniu.'
                : 'I hold professional certificates. Their names, dates, and issuing organisations will be listed here once confirmed.'}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}
