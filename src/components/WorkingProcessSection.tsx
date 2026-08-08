import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Box, Container, Typography } from '@mui/material'
import { workingProcess } from '../data/portfolioContent'
import { SectionHeading } from './common/SectionHeading'

export function WorkingProcessSection() {
  return <Box component="section" id="process" className="section-block process-section"><Container maxWidth="lg"><SectionHeading eyebrow="How I work" title="Product discipline before prototype velocity." description="I translate an ambiguous business challenge into a testable product workflow, partnering across customer, commercial, design, and engineering perspectives." /><Box className="process-track" role="list" aria-label="Product strategy process">{workingProcess.map((step, index) => <Box className="process-item" role="listitem" key={step}><Box className="process-node"><Typography className="process-number">{index + 1}</Typography><Typography sx={{ fontWeight: 700 }}>{step}</Typography></Box>{index < workingProcess.length - 1 && <ArrowForwardRoundedIcon className="process-arrow" />}</Box>)}</Box></Container></Box>
}
