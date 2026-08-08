import { Box, Typography } from '@mui/material'

type Props = { eyebrow: string; title: string; description?: string }

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <Box sx={{ maxWidth: 760 }}>
      <Typography className="eyebrow" component="p">{eyebrow}</Typography>
      <Typography variant="h2" sx={{ mt: 1.5 }}>{title}</Typography>
      {description && <Typography color="text.secondary" sx={{ mt: 2.25, fontSize: { xs: '1rem', md: '1.12rem' } }}>{description}</Typography>}
    </Box>
  )
}
