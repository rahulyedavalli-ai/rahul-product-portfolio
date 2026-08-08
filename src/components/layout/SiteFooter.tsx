import { Box, Container, Stack, Typography } from '@mui/material'

export function SiteFooter() {
  return <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 4 }}><Container maxWidth="lg"><Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} justifyContent="space-between"><Typography variant="body2" color="text.secondary">© 2026 Rahul Yedavalli. All rights reserved.</Typography><Typography variant="body2" color="text.secondary">Product leadership × collaborative engineering</Typography></Stack></Container></Box>
}
