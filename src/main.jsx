import React, { lazy } from 'react'
import { createRoot } from 'react-dom/client'

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'

import { theme } from './theme.js'
import App from './App.jsx'
import StoreProvider from './shared/providers/StoreProvider.jsx'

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
