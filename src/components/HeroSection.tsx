import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { portfolioLinks } from '../data/portfolioContent'

export function HeroSection() {
  return (
    <Box component="section" id="top" className="hero-section"><Container maxWidth="lg">
      <Box sx={{ maxWidth: 1000 }}>
        <Typography className="eyebrow" component="p">Product Marketing · Commercialization Strategy · AI Product Innovation</Typography>
        <Typography variant="h1" sx={{ mt: 3, maxWidth: 960 }}>AI Product Strategy for <Box component="span" sx={{ color: 'primary.main' }}>Commercialization &amp; Marketing</Box></Typography>
        <Typography color="text.secondary" sx={{ mt: 4, maxWidth: 800, fontSize: { xs: '1.08rem', md: '1.3rem' }, lineHeight: 1.65 }}>I explore how AI can help teams move faster from customer insight to business decisions by identifying high-value problems, defining product workflows, and partnering with engineering to bring concepts to life.</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap sx={{ mt: 5, alignItems: { sm: 'center' }, flexWrap: 'wrap' }}>
          <Button variant="contained" size="large" href="#product" endIcon={<ArrowForwardRoundedIcon />}>View Product</Button>
          <Button variant="outlined" size="large" disabled={!portfolioLinks.liveDemo} href={portfolioLinks.liveDemo || undefined}>Live Demo{portfolioLinks.liveDemo ? '' : ' · Coming Soon'}</Button>
          <Button variant="text" size="large" href="#case-study">Product Case Study</Button>
          <Button variant="text" size="large" href={portfolioLinks.linkedin || '#contact'}>LinkedIn</Button>
          <Button variant="text" size="large" disabled={!portfolioLinks.resume} href={portfolioLinks.resume || undefined}>Resume{portfolioLinks.resume ? '' : ' · Coming Soon'}</Button>
          <Button variant="text" size="large" href="#contact">Contact</Button>
        </Stack>
      </Box>
      <Box className="hero-principle"><Typography variant="body2" color="text.secondary">The product lens</Typography><Typography variant="h4" sx={{ mt: 1 }}>Start with the decision, not the technology.</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Define the customer problem, preserve the evidence, design the workflow, and keep people in control of consequential decisions.</Typography></Box>
    </Container></Box>
  )
}
