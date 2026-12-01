import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { AppBar, Container, IconButton, Tab, Tabs, Toolbar, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBackOutlined'

import { selectSelectedProject } from '../../store/projectSlice.js'

export const Navigation = () => {
  const location = useLocation()

  const selectedProject = useSelector(selectSelectedProject)

  const isProjectsPage = location.pathname === '/'

  const tabs = [{ label: 'Sources', path: '/sources' }]

  if (selectedProject?.files?.length > 0) {
    tabs.push({ label: 'Processing', path: '/processing' }, { label: 'Results', path: '/results' })
  }

  const current = tabs.find(tab => tab.path === location.pathname)

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          {!isProjectsPage && (
            <IconButton edge="start" title="Back to projects" component={Link} to="/">
              <ArrowBackIcon />
            </IconButton>
          )}
          {isProjectsPage ? (
            <Typography variant="h6" component="h1">
              Pixels
            </Typography>
          ) : (
            <Typography variant="h6" component="h1" noWrap sx={{ display: { xs: 'none', sm: 'block' } }}>
              {selectedProject?.name}
            </Typography>
          )}
          {!isProjectsPage && (
            <Tabs value={current?.path ?? false} variant="scrollable" sx={{ ml: 'auto' }}>
              {tabs.map(tab => (
                <Tab key={tab.path} label={tab.label} value={tab.path} component={Link} to={tab.path} />
              ))}
            </Tabs>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  )
}
