import Image from './Image.jsx'
import { Divider, ImageList, ImageListItem, useMediaQuery } from '@mui/material'

export default function ImageView({ imageIdsOrUrls, results = false }) {

  const cols = useMediaQuery(theme => theme.breakpoints.up('md')) ? 3 : 1

  const images = imageIdsOrUrls.flatMap((image, index) => {
    const elements = []

    if (results && index !== 0 && index % 3 === 0) {
      elements.push((
        <ImageListItem key={`${index}-divider`} cols={cols}>
          <Divider />
        </ImageListItem>
      ))
    }

    const alt = results ? `Result Image ${index + 1}` : `Source Image ${index + 1}`
    elements.push((
      <Image
        key={index}
        results={results}
        image={image}
        alt={alt}
      />
    ))

    return elements
  })

  return (
    <ImageList cols={cols} gap={16} sx={{ m: 0 }}>
      {images}
    </ImageList>
  )
}
