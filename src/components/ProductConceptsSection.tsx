import { Box, Container, Grid } from '@mui/material'
import { productConcepts } from '../data/portfolioContent'
import { SectionHeading } from './common/SectionHeading'
import { ProductConceptCard } from './ProductConceptCard'

export function ProductConceptsSection() {
  return <Box component="section" id="concepts" className="section-block"><Container maxWidth="lg"><SectionHeading eyebrow="Product concepts" title="Recurring business problems, designed as focused AI workflows." description="Each concept begins with a real strategic job to be done. It then explores where AI can improve speed, consistency, traceability, or scale." /><Grid container spacing={2.5} sx={{ mt: { xs: 5, md: 7 } }}>{productConcepts.map((concept) => <Grid size={{ xs: 12, md: 6 }} key={concept.title}><ProductConceptCard {...concept} /></Grid>)}</Grid></Container></Box>
}
