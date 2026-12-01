import { Fragment } from 'react'

import { Backdrop, CircularProgress } from '@mui/material'

export default function LoadingIndicator({ loading = true, children = null }) {

  return (
    <Fragment>
      {children}
      <Backdrop open={loading} sx={{ zIndex: 'modal' }}>
        <CircularProgress aria-label="Loading" />
      </Backdrop>
    </Fragment>
  )
}
