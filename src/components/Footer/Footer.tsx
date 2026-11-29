import { useContext } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { fadeIn } from '#/ui/motion'
import { AppLanguageContext } from '#/contexts/AppLanguageContext'

export function Footer() {
  const { language } = useContext(AppLanguageContext)
  const isPL = language.appLanguage === 'PL'

  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        py: { xs: 3, md: 4 },
        ...fadeIn(480),
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 2 } }}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Dawid Piegza.{' '}
          {isPL ? 'Wszelkie prawa zastrzeżone.' : 'All rights reserved.'}
        </Typography>
      </Container>
    </Box>
  )
}
