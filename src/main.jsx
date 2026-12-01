import React, { lazy } from 'react'
import { createRoot } from 'react-dom/client'

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'

import App from './App.jsx'
import StoreProvider from './shared/providers/StoreProvider.jsx'

import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

const ProjectPage = lazy(() => import('./features/projects/pages/ProjectPage.jsx'))
const SourcesPage = lazy(() => import('./features/projects/pages/SourcesPage.jsx'))
const ProcessingPage = lazy(() => import('./features/projects/pages/ProcessingPage'))
const ResultsPage = lazy(() => import('./features/projects/pages/ResultsPage'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <ProjectPage />,
      },
      {
        path: 'sources',
        element: <SourcesPage />,
      },
      {
        path: 'processing',
        element: <ProcessingPage />,
      },
      {
        path: 'results',
        element: <ResultsPage />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
], { basename: import.meta.env.BASE_URL })

const theme = createTheme({
  palette: {
    primary: { main: '#1434CB' },
    background: { default: '#F5F5F5' },
  },
})

const root = createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <StoreProvider>
        <RouterProvider router={router} />
      </StoreProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
