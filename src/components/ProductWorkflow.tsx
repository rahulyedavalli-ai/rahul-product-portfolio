import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Box, Typography } from '@mui/material'
import { productWorkflow } from '../data/portfolioContent'

export function ProductWorkflow() {
  return <Box className="workflow-grid" role="list" aria-label="Commercialization Copilot workflow">{productWorkflow.map((step, index) => <Box className="workflow-item" role="listitem" key={step}><Box className="workflow-step"><Typography className="step-number">0{index + 1}</Typography><Typography sx={{ fontWeight: 700, lineHeight: 1.3 }}>{step}</Typography></Box>{index < productWorkflow.length - 1 && <ArrowForwardRoundedIcon className="workflow-arrow" />}</Box>)}</Box>
}
