import { createFileRoute, Link } from '@tanstack/react-router'
import { Box, Button, Container, Grid, Typography } from '@mui/material'
import { useContext } from 'react'
import me_main_photo from '#/../public/me_main_photo.png'
import { fadeIn, rise } from '#/ui/motion'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'

  return (
    <Container
      maxWidth="xl"
      sx={{
        minHeight: {
          xs: '100vh',
          lg: '100vh',
        },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Grid
        container
        direction="row"
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
        }}
      >
        <Grid
          container
          size={{
            xs: 12,
            lg: 6,
          }}
          sx={{
            px: 3,
            paddingBottom: 2,
          }}
        >
          <Grid size={12}>
            <Typography
              sx={{
                fontSize: {
                  xs: 'h4.fontSize',
                  lg: 'h2.fontSize',
                },
                marginTop: 'auto',
                ...rise(0),
              }}
              color="textPrimary"
            >
              {isPL ? 'Cześć,' : 'Hello,'}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Typography
              component="h1"
              sx={{
                fontSize: {
                  xs: 'h4.fontSize',
                  lg: 'h2.fontSize',
                },
                ...rise(80),
              }}
              color="textPrimary"
              gutterBottom
            >
              {isPL ? 'Nazywam się ' : "I'm "}
              <Box component="span" sx={{ color: 'primary.main' }}>
                Dawid Piegza
              </Box>
            </Typography>
          </Grid>
          <Grid size={12}>
            <Typography
              sx={{
                mt: {
                  xs: 1,
                  lg: 2,
                },
                fontSize: {
                  xs: 'body1.fontSize',
                  lg: 'h5.fontSize',
                },
                ...rise(160),
              }}
              color="textPrimary"
              gutterBottom
            >
              {isPL ? (
                <>
                  Jestem{' '}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    młodszym administratorem sieci
                  </Box>{' '}
                  z Krakowa, pracuję u operatora ISP i mam solidne podstawy w{' '}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    tworzeniu stron internetowych
                  </Box>{' '}
                  jako kompetencji uzupełniającej oraz pasję do technologii.
                </>
              ) : (
                <>
                  I'm{' '}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    junior network administrator
                  </Box>{' '}
                  based in Kraków, Poland, working for an ISP, with a solid
                  foundation in{' '}
                  <Box component="span" sx={{ color: 'primary.main' }}>
                    web development
                  </Box>{' '}
                  as a supporting skill and a passion for technology.
                </>
              )}
            </Typography>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 0,
            }}
            sx={{
              display: {
                xs: 'flex',
                lg: 'none',
              },
              justifyContent: 'center',
              alignItems: 'center',
              padding: 0,
            }}
          >
            <Box
              component="img"
              sx={{
                height: 'auto',
                width: '75%',
                ...fadeIn(240),
              }}
              alt={isPL ? 'Portret Dawida Piegzy' : 'Portrait of Dawid Piegza'}
              src={me_main_photo}
            />
          </Grid>
          <Grid
            size={12}
            sx={{
              mt: {
                xs: 2,
                lg: 5,
              },
              ...rise(240),
            }}
          >
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              disableElevation
              color="primary"
              fullWidth
            >
              {isPL
                ? 'Masz pytanie? Napisz do mnie'
                : 'Got a question? Get in touch'}
            </Button>
          </Grid>
        </Grid>
        <Grid
          size={{
            xs: 0,
            lg: 6,
          }}
          sx={{
            display: {
              xs: 'none',
              lg: 'flex',
            },
            justifyContent: 'center',
            alignItems: 'center',
            padding: 3,
          }}
        >
          <Box
            component="img"
            sx={{
              height: 'auto',
              width: '75%',
              ...fadeIn(240),
            }}
            alt=""
            src={me_main_photo}
          />
        </Grid>
      </Grid>
    </Container>
  )
}
