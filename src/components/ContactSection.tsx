import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded'
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded'
import { Box, Container, Grid, Stack, Typography } from '@mui/material'
import { portfolioLinks } from '../data/portfolioContent'

const items = [
  { label: 'LinkedIn', detail: 'Connect on LinkedIn', icon: <LinkedInIcon />, primary: true, href: portfolioLinks.linkedin },
  { label: 'Resume', detail: 'Resume link coming soon', icon: <ArticleRoundedIcon />, primary: true, href: portfolioLinks.resume },
  { label: 'Email', detail: 'Start a conversation', icon: <EmailRoundedIcon />, primary: true, href: portfolioLinks.email },
  { label: 'Technical Details', detail: 'Optional GitHub link', icon: <GitHubIcon />, primary: false, href: portfolioLinks.github },
]

export function ContactSection() {
  const visibleItems = items.filter((item) => item.primary || item.href)

  return <Box component="section" id="contact" className="section-block contact-section"><Container maxWidth="lg"><Grid container spacing={{ xs: 5, md: 10 }} alignItems="end"><Grid size={{ xs: 12, md: 6 }}><Typography className="eyebrow light" component="p">Contact</Typography><Typography variant="h2" sx={{ color: 'white', mt: 1.5 }}>Let’s turn a recurring business problem into a better product workflow.</Typography></Grid><Grid size={{ xs: 12, md: 6 }}><Typography sx={{ color: '#C8D6E5', fontSize: '1.1rem', maxWidth: 560 }}>Interested in AI product strategy, commercialization, customer insight, or portfolio decisions? Connect through any of the channels below.</Typography></Grid></Grid><Box className="contact-grid">{visibleItems.map((item) => {
    const content = <><Stack direction="row" justifyContent="space-between" alignItems="flex-start"><Box className="contact-icon">{item.icon}</Box><OpenInNewRoundedIcon sx={{ color: '#7F95A8' }} /></Stack><Typography variant="h4" sx={{ color: 'white', mt: 3 }}>{item.label}</Typography><Typography variant="body2" sx={{ color: '#AFC0CF', mt: 0.75 }}>{item.href ? `Open ${item.label}` : item.detail}</Typography></>
    return item.href ? <Box component="a" href={item.href} target="_blank" rel="noreferrer" className={`contact-card ${!item.primary ? 'secondary' : ''}`} key={item.label} sx={{ textDecoration: 'none' }}>{content}</Box> : <Box className={`contact-card ${!item.primary ? 'secondary' : ''}`} key={item.label} aria-disabled="true">{content}</Box>
  })}</Box></Container></Box>
}
