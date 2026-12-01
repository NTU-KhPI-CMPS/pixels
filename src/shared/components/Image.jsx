import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'

import { Fab, ImageListItem } from '@mui/material'
import DeleteIcon from '@mui/icons-material/DeleteOutlined'

import { deleteImage, getImage } from '../utils/indexedDBUtils.js'
import { projectActions } from '../../store/projectSlice.js'

export default function Image({ results, alt, image }) {

  const dispatch = useDispatch()

  const urlRef = useRef(null)
  const imgRef = useRef(null)
  const [url, setUrl] = useState(null)

  useEffect(() => {
    if (results) {
      setUrl(image)
      return
    }

    getImage(image)
      .then((image) => {
        if (urlRef.current) {
          URL.revokeObjectURL(urlRef.current)
        }
        urlRef.current = URL.createObjectURL(image.blob)
        setUrl(urlRef.current)
      })

    return () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current)
      }
    }
  }, [image, results])

  async function deleteImageClicked() {
    await deleteImage(image)
    dispatch(projectActions.fileDeleted(image))
  }

  function onFullScreen() {
    imgRef.current.requestFullscreen()
  }

  return (
    <ImageListItem>
      {!results && (
        <Fab
          size="small"
          title="Delete this image"
          sx={{ position: 'absolute', top: 8, right: 8 }}
          onClick={deleteImageClicked}
        >
          <DeleteIcon color="error" />
        </Fab>
      )}
      <img
        ref={imgRef}
        src={url}
        alt={alt}
        onClick={onFullScreen}
      />
    </ImageListItem>
  )
}
