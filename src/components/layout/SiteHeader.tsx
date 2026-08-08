import { useState } from 'react'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { AppBar, Box, Container, Drawer, IconButton, Stack, Toolbar, Typography } from '@mui/material'

const navItems = [
  { label: 'Product', href: '#product' }, { label: 'Case Study', href: '#case-study' }, { label: 'Concepts', href: '#concepts' },
  { label: 'How I Work', href: '#process' }, { label: 'About', href: '#about' }, { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <AppBar position="sticky" color="transparent" elevation={0} className="site-header">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 78 } }}>
          <Box component="a" href="#top" className="brand-lockup">
            <Typography className="brand-name">Rahul Yedavalli<span className="brand-dot">.</span></Typography>
            <Typography className="brand-role">Product Marketing &amp; Commercialization Leader</Typography>
          </Box>
          <Stack direction="row" spacing={3.5} sx={{ ml: 'auto', display: { xs: 'none', md: 'flex' } }}>
            {navItems.map((item) => <Typography className="nav-link" component="a" href={item.href} key={item.href}>{item.label}</Typography>)}
          </Stack>
          <IconButton aria-label="Open navigation" onClick={() => setOpen(true)} sx={{ ml: 'auto', display: { md: 'none' } }}><MenuRoundedIcon /></IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 290, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}><IconButton aria-label="Close navigation" onClick={() => setOpen(false)}><CloseRoundedIcon /></IconButton></Box>
          <Stack spacing={3} sx={{ mt: 4 }}>
            {navItems.map((item) => <Typography component="a" href={item.href} key={item.href} onClick={() => setOpen(false)} sx={{ color: 'text.primary', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 650 }}>{item.label}</Typography>)}
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  )
}
