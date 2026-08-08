import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import GitHubIcon from '@mui/icons-material/GitHub'
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded'
import { Box, Button, Card, CardContent, Container, Divider, Grid, Stack, Typography } from '@mui/material'
import {
  featuredProductOwnership,
  portfolioLinks,
  productDecisions,
  productDetails,
  roadmap,
} from '../data/portfolioContent'
import { SectionHeading } from './common/SectionHeading'
import { StatusBadge } from './common/StatusBadge'
import { ProductPreview } from './ProductPreview'
import { ProductWorkflow } from './ProductWorkflow'

export function FeaturedProductSection() {
  return (
    <Box component="section" id="product" className="section-block white-section">
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          justifyContent="space-between"
          alignItems={{ md: 'flex-end' }}
        >
          <SectionHeading
            eyebrow="Featured product"
            title="Commercialization Copilot"
            description="Turn fragmented customer research into an evidence-grounded commercial recommendation that a leadership team can review and defend."
          />
          <Box sx={{ flexShrink: 0 }}><StatusBadge label="Working MVP" /></Box>
        </Stack>

        <Box sx={{ mt: { xs: 6, md: 8 } }}>
          <Typography variant="h4" sx={{ mb: 3 }}>From customer evidence to business decision</Typography>
          <ProductWorkflow />
        </Box>

        <Box sx={{ mt: { xs: 7, md: 10 } }}><ProductPreview /></Box>

        <Box id="case-study" sx={{ mt: { xs: 7, md: 10 }, maxWidth: 760 }}>
          <Typography className="eyebrow" component="p">Product case study</Typography>
          <Typography variant="h3" sx={{ mt: 1.5 }}>
            A decision-support experience grounded in customer evidence.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.12rem' } }}>
            The case study focuses on the business problem, intended users, product workflow, decision
            value, and product leadership choices. It does not expose technical implementation.
          </Typography>
        </Box>

        <Grid container spacing={2.5} sx={{ mt: { xs: 4, md: 5 } }}>
          {productDetails.map((detail) => (
            <Grid size={{ xs: 12, md: 6 }} key={detail.title}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 }, '&:last-child': { pb: { xs: 3, md: 4 } } }}>
                  <Typography variant="h4">{detail.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5 }}>{detail.body}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} sx={{ mt: 3 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ height: '100%', bgcolor: '#102A43', color: 'white', border: 0 }}>
              <CardContent sx={{ p: { xs: 3, md: 4.5 }, '&:last-child': { pb: { xs: 3, md: 4.5 } } }}>
                <Typography className="eyebrow light" component="p">Product decisions</Typography>
                <Typography variant="h3" sx={{ mt: 1.5 }}>Designed for trust, not automation theater.</Typography>
                <Stack spacing={2.25} sx={{ mt: 4 }}>
                  {productDecisions.map((decision, index) => (
                    <Stack direction="row" spacing={1.5} key={decision}>
                      <Typography sx={{ color: '#8FAEFF', fontWeight: 800 }}>0{index + 1}</Typography>
                      <Typography sx={{ color: '#D7E2EC' }}>{decision}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: { xs: 3, md: 4.5 }, '&:last-child': { pb: { xs: 3, md: 4.5 } } }}>
                <Typography className="eyebrow" component="p">Roadmap themes</Typography>
                <Typography variant="h3" sx={{ mt: 1.5 }}>Build the decision experience in layers.</Typography>
                <Stack sx={{ mt: 3 }} divider={<Divider flexItem />}>
                  {roadmap.map((item) => (
                    <Box
                      key={item.horizon}
                      sx={{ py: 2.25, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '90px 1fr' }, gap: 1 }}
                    >
                      <Typography color="primary.main" sx={{ fontWeight: 800 }}>{item.horizon}</Typography>
                      <Box>
                        <Typography sx={{ fontWeight: 700 }}>{item.title}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{item.body}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={2.5} sx={{ mt: 3 }}>
          {featuredProductOwnership.map((item) => (
            <Grid size={{ xs: 12, md: 6 }} key={item.title}>
              <Card sx={{ height: '100%', boxShadow: 'none', bgcolor: '#F7F9FC' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 }, '&:last-child': { pb: { xs: 3, md: 4 } } }}>
                  <Typography className="eyebrow" component="p">{item.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5 }}>{item.body}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap sx={{ mt: 5, alignItems: { sm: 'center' }, flexWrap: 'wrap' }}>
          <Button variant="contained" href={portfolioLinks.product} endIcon={<ArrowForwardRoundedIcon />}>View Product</Button>
          <Button
            variant="outlined"
            disabled={!portfolioLinks.liveDemo}
            href={portfolioLinks.liveDemo || undefined}
            endIcon={<OpenInNewRoundedIcon />}
          >
            Live Demo{portfolioLinks.liveDemo ? '' : ' · Coming Soon'}
          </Button>
          <Button variant="outlined" href={portfolioLinks.caseStudy}>Product Case Study</Button>
          {portfolioLinks.github && (
            <Button variant="text" href={portfolioLinks.github} startIcon={<GitHubIcon />}>Technical Details</Button>
          )}
        </Stack>
      </Container>
    </Box>
  )
}
