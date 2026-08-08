import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { StatusBadge } from './common/StatusBadge'

type Props = {
  title: string
  problem: string
  targetUser: string
  workflow: string
  intendedValue: string
}

export function ProductConceptCard({ title, problem, targetUser, workflow, intendedValue }: Props) {
  const details = [
    { label: 'Problem', value: problem },
    { label: 'Target user', value: targetUser },
    { label: 'Simple workflow', value: workflow },
    { label: 'Intended value', value: intendedValue },
  ]

  return (
    <Card className="concept-card">
      <CardContent sx={{ p: { xs: 3, md: 4 }, '&:last-child': { pb: { xs: 3, md: 4 } }, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="flex-start">
          <Typography variant="h3">{title}</Typography>
          <Box sx={{ flexShrink: 0 }}><StatusBadge label="Product Concept" /></Box>
        </Stack>
        <Stack spacing={2.25} sx={{ mt: 3.5, flexGrow: 1 }}>
          {details.map((detail) => (
            <Box key={detail.label}>
              <Typography className="concept-detail-label">{detail.label}</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.65 }}>{detail.value}</Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}
