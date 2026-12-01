import { Button } from '@mui/material'

export default function FileInput({ title, accept, handler }) {

  async function fileSelected(event) {
    if (event.target.files && event.target.files.length > 0) {
      handler(event.target.files[0])
      event.target.value = null
    }
  }

  return (
    <Button variant="contained" component="label" sx={{ textAlign: 'center' }}>
      {title}
      <input
        type="file"
        accept={accept}
        hidden
        onChange={fileSelected}
      />
    </Button>
  )
}
