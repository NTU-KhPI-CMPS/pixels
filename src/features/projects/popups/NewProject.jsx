import { useState } from 'react'

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from '@mui/material'

export default function NewProjectPopup({ onClose }) {
  const [text, setText] = useState('')

  return (
    <Dialog open fullWidth maxWidth="xs" onClose={() => onClose('')}>
      <DialogTitle>
        Create New Project
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          Enter the name of the new project
        </DialogContentText>
        <TextField
          autoFocus
          required
          fullWidth
          margin="normal"
          label="Project Name"
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose('')}>
          Cancel
        </Button>
        <Button variant="contained" disabled={!text} onClick={() => onClose(text)}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  )
}
