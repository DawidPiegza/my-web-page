import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { fadeIn } from '#/ui/motion'

export function Footer() {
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
          © {new Date().getFullYear()} Dawid Piegza. All rights reserved.
        </Typography>
      </Container>
    </Box>
  )
}
