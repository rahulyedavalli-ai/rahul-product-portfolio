import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import { Box, Chip, Stack, Typography } from '@mui/material'

const evidence = ['Evidence grouped into recurring customer needs', 'Assumptions separated from direct research signals', 'Source traceability retained for human review']

export function ProductPreview() {
  return <Box className="product-preview" aria-label="Conceptual Commercialization Copilot interface preview">
    <Box className="preview-chrome"><Box className="window-dots" aria-hidden="true"><span /><span /><span /></Box><Typography variant="caption" color="text.secondary">Conceptual interface preview</Typography></Box>
    <Box className="preview-layout"><Box className="preview-sidebar"><Typography className="preview-brand">CC</Typography>{['Research', 'VOC insights', 'Opportunity', 'Value proposition', 'Strategy'].map((item, index) => <Box className={`preview-nav ${index === 1 ? 'active' : ''}`} key={item}>{item}</Box>)}</Box>
      <Box className="preview-main"><Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between"><Box><Typography variant="caption" color="primary.main" sx={{ fontWeight: 800 }}>VOC SYNTHESIS</Typography><Typography variant="h4" sx={{ mt: 0.5 }}>Evidence review</Typography></Box><Chip icon={<AutoAwesomeRoundedIcon />} label="AI-assisted · Human-reviewed" size="small" /></Stack>
        <Box className="preview-summary"><Typography variant="subtitle2">Synthesis approach</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>Organize research signals, expose supporting evidence, and flag gaps before moving to recommendations.</Typography></Box>
        <Box className="preview-evidence-grid">{evidence.map((item, index) => <Box className="evidence-card" key={item}><Stack direction="row" spacing={1} alignItems="center"><CheckCircleRoundedIcon color="primary" sx={{ fontSize: 18 }} /><Typography variant="caption" sx={{ fontWeight: 800 }}>REVIEW {index + 1}</Typography></Stack><Typography variant="body2" sx={{ mt: 1.25 }}>{item}</Typography><Box className="evidence-line" /><Box className="evidence-line short" /></Box>)}</Box>
      </Box></Box>
  </Box>
}
