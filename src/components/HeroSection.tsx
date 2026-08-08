import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { portfolioLinks } from '../data/portfolioContent'

export function HeroSection() {
  return (
    <Box component="section" id="top" className="hero-section"><Container maxWidth="lg">
      <Box sx={{ maxWidth: 1000 }}>
        <Typography className="eyebrow" component="p">Product Marketing · Commercialization Strategy · AI Product Innovation</Typography>
        <Typography variant="h1" sx={{ mt: 3, maxWidth: 960 }}>AI Product Strategy for <Box component="span" sx={{ color: 'primary.main' }}>Commercialization &amp; Marketing</Box></Typography>
        <Typography color="text.secondary" sx={{ mt: 4, maxWidth: 840, fontSize: { xs: '1.08rem', md: '1.3rem' }, lineHeight: 1.65 }}>I design AI-enabled products that turn customer research into clearer commercialization decisions through structured workflows, evidence-backed recommendations, and human-centered decision support.</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap sx={{ mt: 5, alignItems: { sm: 'center' }, flexWrap: 'wrap' }}>
          <Button variant="contained" size="large" href="#product" endIcon={<ArrowForwardRoundedIcon />}>View Product</Button>
          {portfolioLinks.liveDemo && <Button variant="outlined" size="large" href={portfolioLinks.liveDemo}>Live Demo</Button>}
          <Button variant="outlined" size="large" href="#case-study">Product Case Study</Button>
          <Button variant="text" size="large" href={portfolioLinks.linkedin || '#contact'}>LinkedIn</Button>
          {portfolioLinks.resume && <Button variant="text" size="large" href={portfolioLinks.resume}>Resume</Button>}
          <Button variant="text" size="large" href="#contact">Contact</Button>
        </Stack>
      </Box>
      <Box className="hero-principle">
        <Typography className="eyebrow" component="p">Why this matters</Typography>
        <Typography variant="h4" sx={{ mt: 1.5 }}>I believe AI creates the most value when it helps people make better business decisions, not when it simply generates more content.</Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5 }}>Throughout my career, I have seen how difficult it can be to turn fragmented customer research into clear commercialization decisions. This portfolio applies product strategy, customer insight, and structured decision support to that recurring challenge.</Typography>
      </Box>
    </Container></Box>
  )
}
