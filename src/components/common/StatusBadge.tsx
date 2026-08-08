import { Chip } from '@mui/material'

export function StatusBadge({ label }: { label: 'Working Prototype' | 'Product Concept' }) {
  const isPrototype = label === 'Working Prototype'
  return <Chip size="small" label={label} sx={{ bgcolor: isPrototype ? '#E5F6EF' : '#EEF2F6', color: isPrototype ? '#126B4D' : '#52677B', border: `1px solid ${isPrototype ? '#BDE7D6' : '#DDE5ED'}` }} />
}
