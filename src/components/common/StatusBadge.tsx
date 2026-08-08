import { Chip } from '@mui/material'

export function StatusBadge({ label }: { label: 'Working MVP' | 'Product Concept' }) {
  const isMvp = label === 'Working MVP'
  return <Chip size="small" label={label} sx={{ bgcolor: isMvp ? '#E5F6EF' : '#EEF2F6', color: isMvp ? '#126B4D' : '#52677B', border: `1px solid ${isMvp ? '#BDE7D6' : '#DDE5ED'}` }} />
}
