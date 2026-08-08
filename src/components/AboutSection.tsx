import { Box, Card, CardContent, Container, Grid, Link, Typography } from '@mui/material'
import { collaboratorLinks } from '../data/portfolioContent'
import { SectionHeading } from './common/SectionHeading'

export function AboutSection() {
  return (
    <Box component="section" id="about" className="section-block white-section">
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 10 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <SectionHeading eyebrow="About" title="Commercial strategy meets product thinking." />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography sx={{ fontSize: { xs: '1.15rem', md: '1.35rem' }, lineHeight: 1.7 }}>
              I am a product marketing and commercialization leader with experience across healthcare,
              industrial technology, digital solutions, customer insights, portfolio strategy, and
              go-to-market execution. My AI product portfolio is an extension of that experience:
              identifying recurring business problems and exploring how generative AI can make strategic
              workflows faster, more scalable, and more evidence-driven.
            </Typography>
            <Card sx={{ mt: 4, bgcolor: '#F7F9FC', boxShadow: 'none' }}>
              <CardContent sx={{ p: { xs: 3, md: 4 }, '&:last-child': { pb: { xs: 3, md: 4 } } }}>
                <Typography className="eyebrow" component="p">My role: Product Lead</Typography>
                <Typography color="text.secondary" sx={{ mt: 1.5 }}>
                  Product concept, business problem definition, user workflow, product requirements, AI
                  use-case design, feature prioritization, testing, and product direction. Engineering
                  implementation is developed collaboratively with{' '}
                  <Link
                    href={collaboratorLinks.engineeringPartnerLinkedin}
                    target="_blank"
                    rel="noreferrer"
                    color="inherit"
                    sx={{ fontWeight: 700, textUnderlineOffset: '3px' }}
                  >
                    Sruthi Pisipati, Engineering Partner
                  </Link>
                  .
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
